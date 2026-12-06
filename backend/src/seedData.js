const departments = ['Computer Science','Information Technology','Electronics & Communication','Electrical Engineering','Mechanical Engineering','Civil Engineering']
const companies = ['TCS','Infosys','Wipro','Accenture','Cognizant','Capgemini','Amazon','Deloitte','Tech Mahindra','Bosch','L&T Technology Services','HCLTech','Mphasis','Zoho','Persistent Systems']
const names = ['Aarav Sharma','Ananya Reddy','Arjun Mehta','Diya Nair','Ishaan Verma','Kavya Iyer','Rahul Singh','Meera Joshi','Vivaan Kapoor','Saanvi Rao','Aditya Patel','Nandini Das']
export const mockData = {
  departments,
  students: Array.from({ length: 120 }, (_, i) => ({ id: `s${i + 1}`, name: names[i % names.length], roll: `CSE${21 + (i % 4)}${String(i + 1).padStart(3, '0')}`, department: departments[i % departments.length], batch: 2021 + (i % 4), cgpa: Number((7 + ((i * 13) % 24) / 10).toFixed(1)), backlogs: i % 13 === 0 ? 1 : 0, skills: ['React','Java','Python'].slice(0, 1 + i % 3), placed: i % 5 === 0 })),
  companies: companies.map((name, i) => ({ id: `c${i + 1}`, name, industry: ['IT Services','Fintech','Consulting'][i % 3], package: 4.5 + (i % 8) * 1.5 })),
  drives: Array.from({ length: 20 }, (_, i) => ({ id: `d${i + 1}`, company: companies[i % companies.length], role: ['Software Engineer','Graduate Analyst','Product Intern','Data Engineer'][i % 4], package: 5 + (i % 8) * 1.5, minCgpa: 6.5 + (i % 4) * .5, departments: [departments[i % departments.length]], deadline: `2026-${String(12 + (i % 2)).padStart(2, '0')}-${String(8 + i).padStart(2, '0')}`, date: `2026-12-${String(10 + i).padStart(2, '0')}`, status: i < 8 ? 'Open' : 'Completed' })),
  applications: Array.from({ length: 140 }, (_, i) => ({ id: `a${i + 1}`, studentId: `s${(i % 120) + 1}`, driveId: `d${(i % 20) + 1}`, status: ['Applied','Shortlisted','Assessment','Technical Interview','Selected'][i % 5] })),
  announcements: [{ id: 'an1', title: 'TCS technical assessment briefing', date: '2026-12-08', type: 'Important' }, { id: 'an2', title: 'Resume clinic registrations open', date: '2026-12-11', type: 'Workshop' }]
}
