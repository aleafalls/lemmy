'use client'

import { useRouter } from 'next/navigation'
import ErrorBanner from '@/components/ui/ErrorBanner'

export default function DashboardErrorState({ message }: { message: string }) {
  const router = useRouter()

  return (
    <div style={{ padding: '40px 20px' }}>
      <ErrorBanner message={message} onRetry={() => router.refresh()} />
    </div>
  )
}
