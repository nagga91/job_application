const express=require('express')
const { Signup, SignIn, UpdateCompany, ValidateApplication } = require('../controllers/company')
const isAuth = require('../middleware/isAuth')
const CompanyRouter=express.Router()

CompanyRouter.post('/create',Signup)
CompanyRouter.post('/login',SignIn)
CompanyRouter.put('/update/:id',isAuth,UpdateCompany)
CompanyRouter.get('/getcurrent',isAuth,(req,res)=>{
    const company= req.user
    res.status(200).send({msg:'company connected',company})
})
CompanyRouter.post('/validateApplication',isAuth,ValidateApplication)
module.exports=CompanyRouter