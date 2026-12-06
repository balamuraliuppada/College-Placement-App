import request from 'supertest'
import { app } from './app.js'
import { prepareStore } from './store.js'

beforeAll(async () => prepareStore())
describe('College Placement API', () => {
  it('reports health', async () => { const response = await request(app).get('/api/health'); expect(response.status).toBe(200); expect(response.body.data.status).toBe('ok') })
  it('logs in a demo user and returns a JWT', async () => { const response = await request(app).post('/api/auth/login').send({ email: 'admin@college.edu', password: 'Admin@123' }); expect(response.status).toBe(200); expect(response.body.data.token).toBeTruthy() })
  it('rejects protected routes without a token', async () => { const response = await request(app).get('/api/stats'); expect(response.status).toBe(401); expect(response.body.error.code).toBe('UNAUTHENTICATED') })
})
