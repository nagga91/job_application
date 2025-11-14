const jobs=require('../models/job')

exports.createJob=async(req,res)=>{
    try {
        const newJob=new jobs({...req.body,CompanyID:req.user._id})
        await newJob.save()
        res.status(201).send({msg:'job created',job:newJob})
    } catch (error) {
        res.status(500).send({msg:'failed to create the job'})
    }
}

exports.ApplyJob=async(req,res)=>{
    try {
        const {id}=req.params
        // console.log('id',id)
        const job= await jobs.findById(id)
        const existUser=job.applicants.find(el=>el.toString()===(req.user._id).toString())
        // console.log((req.user._id).toString())
        // console.log(job.applicants)
        // console.log("exist user ",existUser)
        if (existUser) {
            res.status(400).send({msg:'you are already applied'})
        }
        else{
        job.applicants=[...job.applicants,req.user._id]
        await job.save()
        res.status(200).send({msg:'application accepted',job})
        }
       
    } catch (error) {
        res.status(500).send({msg:'failed to apply',error})
    }
}

exports.getJobsByCompany=async(req,res)=>{
    try {
        const jobsComapny= await jobs.find({CompanyID: req.user._id}).populate('applicants')
        res.status(200).send({msg:"your job opennings",jobs:jobsComapny})
    } catch (error) {
         res.status(500).send({msg:'failed to find jobs',error})
    }
}

exports.getAllJobs=async(req,res)=>{
    try {
        const alljobs=await jobs.find().populate('CompanyID')
        res.status(200).send({msg:'all jobs',jobs:alljobs})
    } catch (error) {
        res.status(500).send({msg:'failed to get jobs',error})
    }
}

exports.RemoveJob=async(req,res)=>{
    const {id}=req.params
    try {
        const job= await jobs.findById(id)
        const company=req.user
        // console.log(company._id)
        // console.log(job.CompanyID)
        if (company._id.toString() == job.CompanyID.toString()) {
           await jobs.deleteOne({_id: job._id})
           res.status(200).send({msg:'job deleted'})
        }
        else{
            res.status(400).send({msg:'you are not the owner of this job'})
        }
        
    } catch (error) {
        res.status(500).send({msg:'failed to delete job'})
    }
}

exports.updateJob=async(req,res)=>{
    const {id}=req.params
    try {
          const job= await jobs.findById(id)
        const company=req.user
        // console.log(company._id)
        // console.log(job.CompanyID)
        if (company._id.toString() == job.CompanyID.toString()) {
           await jobs.updateOne({_id: job._id},{$set:{...req.body}})
           res.status(200).send({msg:'job updated'})
        }
        else{
            res.status(400).send({msg:'you are not the owner of this job'})
        }
        
    } catch (error) {
         res.status(500).send({msg:'failed to update job'})
    }
}