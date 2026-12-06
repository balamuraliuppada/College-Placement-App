import { prepareStore, store } from './store.js'
await prepareStore()
console.log(`Seed data ready: ${store.students.length} students, ${store.drives.length} drives, ${store.companies.length} companies`)
