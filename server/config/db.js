import dotenv from 'dotenv'
dotenv.config()

import { neon } from '@neondatabase/serverless'

console.log('DATABASE_URL:', process.env.DATABASE_URL) // this should print the actual URL

const sql = neon(process.env.DATABASE_URL)

export default sql
