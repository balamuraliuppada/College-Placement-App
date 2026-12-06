import jwt from 'jsonwebtoken'
import { config } from '../config.js'
import { AppError } from '../errors.js'
import { store } from '../store.js'

export function signUser(user) { return jwt.sign({ sub: user.id, role: user.role, company: user.company }, config.jwtSecret, { expiresIn: config.jwtExpiresIn }) }
export function authenticate(req, _res, next) {
  const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null
  if (!token) return next(new AppError('Authentication required', 401, 'UNAUTHENTICATED'))
  try { const payload = jwt.verify(token, config.jwtSecret); const user = store.users.find(item => item.id === payload.sub && item.active !== false); if (!user) throw new AppError('User account not found', 401, 'UNAUTHENTICATED'); req.user = user; next() } catch (error) { next(error instanceof AppError ? error : new AppError('Invalid or expired token', 401, 'UNAUTHENTICATED')) }
}
export const authorize = (...roles) => (req, _res, next) => roles.includes(req.user.role) ? next() : next(new AppError('You do not have permission for this resource', 403, 'FORBIDDEN'))
