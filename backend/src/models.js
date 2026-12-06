import mongoose from 'mongoose'

const options = { timestamps: true, versionKey: false }
const userSchema = new mongoose.Schema({ name: { type: String, required: true }, email: { type: String, required: true, unique: true, lowercase: true }, password: { type: String, required: true, select: false }, role: { type: String, enum: ['admin','placement','student','recruiter'], required: true }, active: { type: Boolean, default: true }, company: String, department: String }, options)
const studentSchema = new mongoose.Schema({ name: String, roll: { type: String, unique: true }, email: String, department: String, batch: Number, cgpa: Number, backlogs: Number, skills: [String], resumeUrl: String, placed: Boolean }, options)
const companySchema = new mongoose.Schema({ name: { type: String, required: true }, industry: String, website: String, contactEmail: String, package: Number }, options)
const driveSchema = new mongoose.Schema({ company: { type: String, required: true }, role: { type: String, required: true }, package: Number, minCgpa: Number, departments: [String], deadline: Date, date: Date, status: { type: String, enum: ['Open','Closed','Cancelled','Completed'], default: 'Open' }, description: String, skills: [String], createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }, options)
const applicationSchema = new mongoose.Schema({ studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true }, driveId: { type: mongoose.Schema.Types.ObjectId, ref: 'Drive', required: true }, status: { type: String, enum: ['Applied','Shortlisted','Assessment','Technical Interview','HR Interview','Selected','Rejected'], default: 'Applied' } }, options)
applicationSchema.index({ studentId: 1, driveId: 1 }, { unique: true })
export const User = mongoose.models.User || mongoose.model('User', userSchema)
export const Student = mongoose.models.Student || mongoose.model('Student', studentSchema)
export const Company = mongoose.models.Company || mongoose.model('Company', companySchema)
export const Drive = mongoose.models.Drive || mongoose.model('Drive', driveSchema)
export const Application = mongoose.models.Application || mongoose.model('Application', applicationSchema)
