export const getApiErrorMessage = (error, fallback) => {
  const message = error.response?.data?.message

  if (typeof message === 'string' && message.trim()) return message
  if (error.response) return `The API returned HTTP ${error.response.status}.`
  if (error.request) return 'Cannot reach the API. Check that the Render backend is running and VITE_API_URL is correct.'

  return error.message || fallback
}
