const express=require('express')
const isAuth = require('../middleware/isAuth')
const { createJob, ApplyJob, getJobsByCompany, getAllJobs, RemoveJob, updateJob } = require('../controllers/Job')
const jobRouter=express.Router()

jobRouter.post('/create',isAuth,createJob)
jobRouter.put('/apply/:id',isAuth,ApplyJob)
jobRouter.get("/getmyjobs",isAuth,getJobsByCompany)
jobRouter.get('/all',getAllJobs)
jobRouter.delete('/delete/:id',isAuth,RemoveJob)
jobRouter.put('/update/:id',isAuth,updateJob)

module.exports=jobRouter