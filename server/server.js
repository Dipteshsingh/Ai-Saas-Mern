import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './routes/airoutes.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userroutes.js'

dotenv.config()
const app = express()

connectCloudinary()

app.use(cors());
app.use(express.json())
app.use(clerkMiddleware())



app.get('/',(req,res)=>{
  res.send('Api working')
})

app.use(requireAuth())

app.use('/api/ai',aiRouter)
app.use('/api/user',userRouter)

const PORT = process.env.PORT || 3000;

app.listen(3000,()=>{
  console.log(`Server is running on port ${PORT}`);
  
})