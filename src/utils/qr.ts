import QRCode from 'qrcode'

export function validatePublicUrl(value: string): { valid: boolean; error?: string } {
  const trimmed = value.trim()
  if (!trimmed) {
    return { valid: false, error: 'Enter the intended public website URL.' }
  }

  let parsed: URL
  try {
    parsed = new URL(trimmed)
  } catch {
    return { valid: false, error: 'Enter a full URL starting with https://' }
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { valid: false, error: 'Only http:// or https:// URLs can be encoded.' }
  }

  const host = parsed.hostname.toLowerCase()
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host.endsWith('.local')
  ) {
    return {
      valid: false,
      error: 'Localhost URLs will not work on another phone. Use a public https:// address.',
    }
  }

  return { valid: true }
}

export async function generateQrDataUrl(url: string): Promise<string> {
  return QRCode.toDataURL(url, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 512,
    color: { dark: '#05291f', light: '#ffffff' },
  })
}
