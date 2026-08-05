import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// Sanity cap, not billing enforcement — see the ai_usage table + Pilot
// Readiness Checklist in pantry-app-build-plan.md. Trivial to tune since it
// lives in this one place.
export const DAILY_AI_CALL_LIMIT = 50

// Every AI-calling API route should call this first. Resolves the caller's
// household (401/400 if not signed in or no household) and atomically
// increments+checks today's usage (429 once the household is over the daily
// cap). Returns the resolved context on success, or a NextResponse to return
// immediately on failure.
export async function requireHouseholdForAi() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 })
  }
  const { data: profile } = await supabase
    .from('profiles')
    .select('household_id')
    .eq('id', user.id)
    .single()
  if (!profile?.household_id) {
    return NextResponse.json({ error: 'No household found.' }, { status: 400 })
  }

  const { data: count } = await supabase.rpc('increment_ai_usage', { p_household_id: profile.household_id })
  if ((count ?? 0) > DAILY_AI_CALL_LIMIT) {
    return NextResponse.json(
      { error: "You've used today's AI limit for this household. It resets at midnight UTC." },
      { status: 429 },
    )
  }

  return { supabase, userId: user.id, householdId: profile.household_id }
}
