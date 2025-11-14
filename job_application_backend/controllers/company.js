const companies=require('../models/company')
const bcrypt= require('bcrypt')
const jwt=require('jsonwebtoken')
const nodemailer=require('nodemailer')

exports.Signup=async(req,res)=>{
    const {email,password}=req.body
    try {
        const existCompany= await companies.findOne({email})
        if (existCompany) {
            res.status(400).send({msg:'you have already an account'})
        }
        else{
            let salt=10
            let hashpassword=  bcrypt.hashSync(password,salt)
            let newcompany= new companies(req.body)
            newcompany.password= hashpassword
            await newcompany.save()
            res.status(201).send({msg:'Account created',company:newcompany})
        }
    } catch (error) {
        res.status(500).send({msg:'failed to create the company',error})
    }
}

exports.SignIn=async(req,res)=>{
    const {email,password}=req.body
    try {
        const existCompany= await companies.findOne({email})
         if (!existCompany) {
            res.status(400).send({msg:'you havent an account so you need to sign up'})
        }else{
            const matchedPassword= bcrypt.compareSync(password,existCompany.password)
            if(!matchedPassword){
                res.status(400).send({msg:'wrong password'})
            }
            else{
                const payload={id:existCompany._id,name:existCompany.name}
                const token= jwt.sign(payload,process.env.SecretKey,{expiresIn:"2d"})
                // res.status(200).send({msg:'login in successfully',company:existCompany,token})
                res.cookie('token',token,{
                    httpOnly:true, //js can't read it
                    maxAge:2 * 24 * 60 * 60 * 1000
                })
                res.status(200).send({msg:'login successfuly'})
            }
        }
        
    } catch (error) {
        res.status(500).send({msg:'failed to sign in',error})
    }
}

exports.UpdateCompany=async(req,res)=>{
    const {id}=req.params
    console.log(id)
    const {oldpassword,NewPassword}=req.body
    try {
        const company= await companies.findById(id)
         if (oldpassword && NewPassword ) {
            let matched= bcrypt.compareSync(oldpassword,company.password)
            if (!matched) {
                res.status(400).send({msg:'password is wrong'})
            }
            else{
               const hashpassword= bcrypt.hashSync(NewPassword,10) 
              
               delete req.body.oldpassword
               delete req.body.NewPassword
               await companies.updateOne({_id:company._id},{$set:{...req.body,password:hashpassword}})
               res.status(200).send({msg:'profile updated'})
            }
        }
        else{
            await companies.updateOne({_id:company._id},{$set:{...req.body}})
            
             res.status(200).send({msg:'profile updated'})
        }
    } catch (error) {
        res.status(500).send({msg:'failed to update profil'})
    }
}

exports.ValidateApplication=async(req,res)=>{
    const {email_applicant,job_title,name_applicant,accept}=req.body
    console.log(req.body)
    const transporter= nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:'mnagga@gmail.com',
            pass:process.env.app_password
        }
    })
    const company= req.user
    const mailOptions={
        from:company.email,
        to: email_applicant,
        subject:`Application for ${job_title} in ${company.name}`,
        html: accept?`
        <h4>Hello ${name_applicant},</h4>
        <h5>We are ${company.name}</h5>
        <p>we accept your application and we will call you for an interview in few days</p>
        <p>Best Regards.</p>
        `:
        `
        <h4>Hello ${name_applicant},</h4>
        <h5>We are ${company.name}</h5>
        <p>Sorry, We can't proceed with your application for now but we will keep your cv maybe for anothers opportunities </p>
        <p>Best Regards.</p>
        `
    }
    try {

        await transporter.sendMail(mailOptions,(error,info)=>{
            if (error) {
                res.status(500).send({msg:'failed to validate application'})
            }
            else{
                console.log(info)
                res.status(200).send({msg:'email sent'})
            }
        })
        
    } catch (error) {
        res.status(500).send({msg:'failed to send email'})
    }
}