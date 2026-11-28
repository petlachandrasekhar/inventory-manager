export const notFound = (request, _response, next) => {
  const error = new Error(`Route not found: ${request.method} ${request.originalUrl}`)
  error.statusCode = 404
  next(error)
}

export const errorHandler = (error, _request, response, _next) => {
  const statusCode = error.statusCode || 500
  const message = statusCode === 500 ? 'Internal server error' : error.message

  if (statusCode === 500) console.error(error)
  response.status(statusCode).json({ message })
}