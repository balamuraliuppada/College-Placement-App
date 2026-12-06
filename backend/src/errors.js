export class AppError extends Error {
  constructor(message, statusCode = 500, code = 'INTERNAL_ERROR') { super(message); this.statusCode = statusCode; this.code = code }
}
export const notFound = (message = 'Resource not found') => new AppError(message, 404, 'NOT_FOUND')
export function errorHandler(error, _req, res, _next) {
  const status = error.statusCode || (error.name === 'ValidationError' ? 400 : 500)
  res.status(status).json({ success: false, error: { code: error.code || 'INTERNAL_ERROR', message: error.message || 'Something went wrong' } })
}
