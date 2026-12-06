const names = ['Aarav Sharma','Ananya Reddy','Arjun Mehta','Diya Nair','Ishaan Verma','Kavya Iyer','Rahul Singh','Meera Joshi','Vivaan Kapoor','Saanvi Rao','Aditya Patel','Nandini Das']
const departments = ['Computer Science','Information Technology','Electronics & Communication','Electrical Engineering','Mechanical Engineering','Civil Engineering']
const companies = ['TCS','Infosys','Wipro','Accenture','Cognizant','Capgemini','Amazon','Deloitte','Tech Mahindra','Bosch','L&T Technology Services','HCLTech','Mphasis','Zoho','Persistent Systems']
const skills = ['React','Java','Python','SQL','Node.js','AWS','Figma','Machine Learning']

export const demoUsers = [
  { id: 'u1', name: 'Administrator', email: 'admin@college.edu', password: 'Admin@123', role: 'admin' },
  { id: 'u2', name: 'Placement Cell', email: 'placement@college.edu', password: 'Placement@123', role: 'placement' },
  { id: 'u3', name: 'Riya Sharma', email: 'student@college.edu', password: 'Student@123', role: 'student', department: 'Computer Science', cgpa: 8.7 },
  { id: 'u4', name: 'Campus Recruiter', email: 'recruiter@company.com', password: 'Recruiter@123', role: 'recruiter', company: 'TCS' }
]
export const mockData = {
  students: Array.from({ length: 120 }, (_, i) => ({ id: `s${i + 1}`, name: names[i % names.length], roll: `CSE${21 + (i % 4)}${String(i + 1).padStart(3, '0')}`, department: departments[i % departments.length], batch: 2021 + (i % 4), cgpa: Number((7 + ((i * 13) % 24) / 10).toFixed(1)), backlogs: i % 13 === 0 ? 1 : 0, skills: [skills[i % skills.length], skills[(i + 2) % skills.length]], placed: i % 5 === 0 })),
  companies: companies.map((name, i) => ({ id: `c${i + 1}`, name, industry: ['IT Services','Fintech','Consulting'][i % 3], openings: 1 + (i % 4), package: 4.5 + (i % 8) * 1.5 })),
  drives: Array.from({ length: 20 }, (_, i) => ({ id: `d${i + 1}`, company: companies[i % companies.length], role: ['Software Engineer','Graduate Analyst','Product Intern','Data Engineer'][i % 4], package: 5 + (i % 8) * 1.5, minCgpa: 6.5 + (i % 4) * .5, departments: [departments[i % departments.length], departments[(i + 1) % departments.length]], deadline: `2026-${String(12 + (i % 2)).padStart(2, '0')}-${String(8 + i).padStart(2, '0')}`, date: `Dec ${10 + i}, 2026`, status: i < 8 ? 'Open' : 'Completed' })),
  applications: Array.from({ length: 140 }, (_, i) => ({ id: `a${i + 1}`, studentId: `s${(i % 120) + 1}`, driveId: `d${(i % 20) + 1}`, status: ['Applied','Shortlisted','Assessment','Technical Interview','Selected'][i % 5] })),
  announcements: [{ id: 1, title: 'TCS technical assessment briefing', date: 'Dec 08, 2026', type: 'Important' }, { id: 2, title: 'Resume clinic registrations open', date: 'Dec 11, 2026', type: 'Workshop' }, { id: 3, title: 'Placement cell holiday schedule', date: 'Dec 15, 2026', type: 'Notice' }]
}

export const getStoredData = () => { try { return JSON.parse(localStorage.getItem('campusbridge_data')) || mockData } catch { return mockData } }
export const saveData = data => localStorage.setItem('campusbridge_data', JSON.stringify(data))
export const resetData = () => { localStorage.removeItem('campusbridge_data'); return mockData }
