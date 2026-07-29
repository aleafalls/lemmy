'use client'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

interface ErrorBannerProps {
  message: string
  onRetry?: () => void
  retryLabel?: string
}

export default function ErrorBanner({ message, onRetry, retryLabel = 'Try again' }: ErrorBannerProps) {
  return (
    <Alert
      variant="destructive"
      className="flex items-start gap-2 rounded-11 border-0"
      style={{ padding: '10px 12px' }}
    >
      <i
        className="fi-rr-exclamation"
        style={{ fontSize: 13, display: 'block', lineHeight: 1.4, color: 'var(--red)', flexShrink: 0, marginTop: 2 }}
      />
      <AlertDescription
        style={{ color: 'var(--red)', fontSize: '11.5px', display: 'flex', flexDirection: 'column', gap: 6 }}
      >
        <span>{message}</span>
        {onRetry && (
          <Button
            type="button"
            variant="link"
            onClick={onRetry}
            style={{
              display: 'inline-flex',
              width: 'fit-content',
              height: 'auto',
              padding: 0,
              fontSize: '11.5px',
              fontWeight: 700,
              color: 'var(--red-dark)',
            }}
          >
            {retryLabel}
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}
