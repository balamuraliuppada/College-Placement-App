import mongoose from 'mongoose'
import { config } from './config.js'
export async function connectDatabase() { if (config.useMemoryDb || !config.mongoUri) return { mode: 'memory' }; await mongoose.connect(config.mongoUri); return { mode: 'mongodb' } }
export async function disconnectDatabase() { if (mongoose.connection.readyState) await mongoose.disconnect() }
