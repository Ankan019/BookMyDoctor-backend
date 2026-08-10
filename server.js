import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectClodinary from './config/cloudinary.js'
import addminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'


//app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectClodinary()

//middlewears
app.use(express.json())
app.use(cors())

// api endpoints
app.use('/api/admin',addminRouter) // localhost:4000/api/admin/add-doctor
app.use('/api/doctor', doctorRouter)
app.use('/api/user', userRouter)

app.get('/',(req,res)=>{
    res.send('API WORKING')
})

// Simple health check route to keep Render and MongoDB awake
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Active', message: 'BookMyDoctor server is alive' });
});

app.listen(port, ()=> console.log("Server Started",port))
