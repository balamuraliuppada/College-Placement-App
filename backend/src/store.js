import bcrypt from 'bcryptjs'
import { mockData } from './seedData.js'

const clone = value => JSON.parse(JSON.stringify(value))
const users = [
  { id: 'u1', name: 'Administrator', email: 'admin@college.edu', password: 'Admin@123', role: 'admin', active: true },
  { id: 'u2', name: 'Placement Cell', email: 'placement@college.edu', password: 'Placement@123', role: 'placement', active: true },
  { id: 'u3', name: 'Riya Sharma', email: 'student@college.edu', password: 'Student@123', role: 'student', active: true, department: 'Computer Science', cgpa: 8.7 },
  { id: 'u4', name: 'Campus Recruiter', email: 'recruiter@company.com', password: 'Recruiter@123', role: 'recruiter', active: true, company: 'TCS' }
]
export const store = { users, students: clone(mockData.students), companies: clone(mockData.companies), drives: clone(mockData.drives), applications: clone(mockData.applications), announcements: clone(mockData.announcements), departments: clone(mockData.departments) }
export async function prepareStore() { for (const user of store.users) user.password = await bcrypt.hash(user.password, 10) }
export function publicUser(user) { const safe = { ...user }; delete safe.password; return safe }
export function resetStore() { store.students = clone(mockData.students); store.companies = clone(mockData.companies); store.drives = clone(mockData.drives); store.applications = clone(mockData.applications); store.announcements = clone(mockData.announcements); return store }
