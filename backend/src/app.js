import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import bcrypt from 'bcryptjs'
import { parse, loginSchema, driveSchema, applicationSchema } from './validation.js'
import { authenticate, authorize, signUser } from './middleware/auth.js'
import { AppError, errorHandler, notFound } from './errors.js'
import { publicUser, resetStore, store } from './store.js'

export const app = express()
app.use(helmet()); app.use(cors({ origin: true, credentials: true })); app.use(express.json({ limit: '1mb' })); app.use(morgan('dev'))
const result = (res, data, status = 200) => res.status(status).json({ success: true, data })
const find = (collection, id) => collection.find(item => item.id === id)
function eligibility(student, drive) { const reasons = []; if (!drive.departments.includes(student.department)) reasons.push('Department is not eligible'); if (student.cgpa < drive.minCgpa) reasons.push(`CGPA must be ${drive.minCgpa}+`); if (student.backlogs > 0) reasons.push('Active backlogs are not allowed'); if (new Date(drive.deadline) < new Date()) reasons.push('Application deadline has passed'); return { eligible: reasons.length === 0, reasons } }

app.get('/api/health', (_req, res) => result(res, { status: 'ok', service: 'college-placement-api', timestamp: new Date().toISOString() }))
app.post('/api/auth/login', async (req, res, next) => { try { const { email, password } = parse(loginSchema, req.body); const user = store.users.find(item => item.email === email); if (!user || !user.active || !(await bcrypt.compare(password, user.password))) throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS'); result(res, { token: signUser(user), user: publicUser(user) }) } catch (error) { next(error) } })
app.get('/api/auth/me', authenticate, (req, res) => result(res, { user: publicUser(req.user) }))

app.get('/api/stats', authenticate, (_req, res) => { const placed = store.students.filter(s => s.placed).length; result(res, { students: store.students.length, departments: store.departments.length, recruiters: store.companies.length, activeDrives: store.drives.filter(d => d.status === 'Open').length, placementRate: Number((placed / store.students.length * 100).toFixed(1)) }) })
app.get('/api/students', authenticate, authorize('admin', 'placement'), (req, res) => { const q = String(req.query.q || '').toLowerCase(); const data = store.students.filter(s => !q || `${s.name} ${s.roll} ${s.department}`.toLowerCase().includes(q)); result(res, data) })
app.get('/api/companies', authenticate, (req, res) => result(res, req.user.role === 'recruiter' ? store.companies.filter(c => c.name === req.user.company) : store.companies))
app.get('/api/drives', authenticate, (req, res) => { const data = req.user.role === 'recruiter' ? store.drives.filter(d => d.company === req.user.company) : store.drives; result(res, data) })
app.post('/api/drives', authenticate, authorize('admin', 'placement'), (req, res, next) => { try { const input = parse(driveSchema, req.body); const drive = { id: `d${Date.now()}`, ...input, deadline: input.deadline.toISOString().slice(0, 10), date: input.date?.toISOString().slice(0, 10) || input.deadline.toISOString().slice(0, 10), status: 'Open', createdBy: req.user.id }; store.drives.push(drive); result(res, drive, 201) } catch (error) { next(error) } })
app.patch('/api/drives/:id/status', authenticate, authorize('admin', 'placement'), (req, res, next) => { const drive = find(store.drives, req.params.id); if (!drive) return next(notFound('Placement drive not found')); if (!['Open','Closed','Cancelled','Completed'].includes(req.body.status)) return next(new AppError('Invalid drive status', 400, 'VALIDATION_ERROR')); drive.status = req.body.status; result(res, drive) })
app.get('/api/drives/:id/eligibility', authenticate, authorize('student'), (req, res, next) => { const drive = find(store.drives, req.params.id); const student = store.students.find(s => s.id === 's1'); if (!drive) return next(notFound('Placement drive not found')); result(res, eligibility(student, drive)) })
app.post('/api/applications', authenticate, authorize('student'), (req, res, next) => { try { const { driveId } = parse(applicationSchema, req.body); const drive = find(store.drives, driveId); const student = store.students.find(s => s.id === 's1'); if (!drive) return next(notFound('Placement drive not found')); if (store.applications.some(a => a.driveId === driveId && a.studentId === student.id)) return next(new AppError('You have already applied to this drive', 409, 'DUPLICATE_APPLICATION')); const check = eligibility(student, drive); if (!check.eligible) return next(new AppError(check.reasons.join('; '), 422, 'NOT_ELIGIBLE')); const application = { id: `a${Date.now()}`, studentId: student.id, driveId, status: 'Applied', createdAt: new Date().toISOString() }; store.applications.push(application); result(res, application, 201) } catch (error) { next(error) } })
app.get('/api/applications', authenticate, (req, res) => { const data = req.user.role === 'student' ? store.applications.filter(a => a.studentId === 's1') : store.applications.filter(a => { const drive = find(store.drives, a.driveId); return req.user.role === 'recruiter' ? drive?.company === req.user.company : true }); result(res, data) })
app.patch('/api/applications/:id/status', authenticate, authorize('admin', 'placement', 'recruiter'), (req, res, next) => { const application = find(store.applications, req.params.id); if (!application) return next(notFound('Application not found')); const drive = find(store.drives, application.driveId); if (req.user.role === 'recruiter' && drive?.company !== req.user.company) return next(new AppError('You cannot access this application', 403, 'FORBIDDEN')); application.status = req.body.status; result(res, application) })
app.post('/api/demo/reset', authenticate, authorize('admin'), (_req, res) => result(res, resetStore()))
app.use((_req, _res, next) => next(notFound('Route not found')))
app.use(errorHandler)
