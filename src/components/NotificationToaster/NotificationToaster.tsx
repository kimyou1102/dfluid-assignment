import { Toaster } from 'sonner'

export function NotificationToaster() {
  return (
    <Toaster
      position="bottom-center"
      duration={3000}
      toastOptions={{
        style: {
          background: 'var(--color-ink)',
          color: 'var(--color-page)',
          borderColor: 'var(--color-ink)',
          fontFamily: 'var(--font-montserrat)',
          fontSize: 'var(--control-text-size)',
          letterSpacing: 'var(--text-tracking)',
        },
      }}
    />
  )
}
