export const isHttpMapLink = (value: string) => {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export const validateMapLink = (value: unknown) =>
  value === null ||
  value === undefined ||
  value === '' ||
  (typeof value === 'string' && isHttpMapLink(value)) ||
  'Enter a valid HTTP or HTTPS map link.'
