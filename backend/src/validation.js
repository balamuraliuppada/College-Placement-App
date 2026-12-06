import { z } from 'zod'
export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) })
export const driveSchema = z.object({ company: z.string().min(2), role: z.string().min(2), package: z.number().positive(), minCgpa: z.number().min(0).max(10), departments: z.array(z.string()).min(1), deadline: z.coerce.date(), date: z.coerce.date().optional(), description: z.string().optional(), skills: z.array(z.string()).default([]) })
export const applicationSchema = z.object({ driveId: z.string().min(1) })
export function parse(schema, value) { const result = schema.safeParse(value); if (!result.success) { const error = new Error(result.error.issues.map(issue => `${issue.path.join('.') || 'field'}: ${issue.message}`).join('; ')); error.statusCode = 400; error.code = 'VALIDATION_ERROR'; throw error } return result.data }
