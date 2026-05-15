import express from 'express'
import { addDoctor, adminDashboard, allDoctors, appointmentAdmin, appointmentCancel, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewears/multer.js'
import authAdmin from '../middlewears/authAdmin.js'
import { changeAvailability } from '../controllers/doctorController.js'

const addminRouter = express.Router()

addminRouter.post('/add-doctor', authAdmin, upload.single('image'), addDoctor)
addminRouter.post('/login', loginAdmin)
addminRouter.post('/all-doctors', authAdmin, allDoctors)
addminRouter.post('/change-availability', authAdmin, changeAvailability)
addminRouter.get('/appointments', authAdmin, appointmentAdmin)
addminRouter.post('/cancel-appointment', authAdmin, appointmentCancel)
addminRouter.get('/dashboard', authAdmin, adminDashboard)



export default addminRouter