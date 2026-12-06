import { describe, expect, it } from 'vitest'
import { getEligibility } from './eligibility'
const student = { department: 'Computer Science', cgpa: 8.2, backlogs: 0 }
const drive = { departments: ['Computer Science'], minCgpa: 7, deadline: '2026-12-31' }
describe('getEligibility', () => { it('accepts a matching student', () => expect(getEligibility(student, drive).eligible).toBe(true)); it('returns useful reasons', () => expect(getEligibility({ ...student, cgpa: 6 }, drive).reasons).toContain('CGPA must be 7+')); it('rejects active backlogs', () => expect(getEligibility({ ...student, backlogs: 1 }, drive).eligible).toBe(false)) })
