import { AlertTriangle } from 'lucide-react'

interface PlaceholderBannerProps {
  title?: string
  message: string
}

export function PlaceholderBanner({
  title = 'Unverified placeholder information',
  message,
}: PlaceholderBannerProps) {
  return (
    <div className="placeholder-banner" role="note">
      <AlertTriangle size={20} />
      <div>
        <strong>{title}</strong>
        <p>{message}</p>
      </div>
    </div>
  )
}
