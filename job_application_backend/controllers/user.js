const users=require('../models/user')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')


exports.Signup=async(req,res)=>{
    const {email,password}=req.body
    try {
        const existUser= await users.findOne({email})
        if (existUser) {
            res.status(400).send({msg:'you have already an account'})
        }
        else{
            let salt=10
            let hashpassword=  bcrypt.hashSync(password,salt)
            let newuser= new users(req.body)
            newuser.password= hashpassword
            await newuser.save()
            res.status(201).send({msg:'Account created',user:newuser})
        }
    } catch (error) {
        res.status(500).send({msg:'failed to create the user',error})
    }
}

exports.SignIn=async(req,res)=>{
    const {email,password}=req.body
    try {
        const existUser= await users.findOne({email})
         if (!existUser) {
            res.status(400).send({msg:'you havent an account so you need to sign up'})
        }else{
            const matchedPassword= bcrypt.compareSync(password,existUser.password)
            if(!matchedPassword){
                res.status(400).send({msg:'wrong password'})
            }
            else{
                const payload={id:existUser._id,name:existUser.name}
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

exports.UpdateUser=async(req,res)=>{
    const {id}=req.params
    console.log(id)
    const {oldpassword,NewPassword}=req.body
    console.log(req.body)
    try {
        const User= await users.findById(id)
        if (oldpassword && NewPassword ) {
            let matched= bcrypt.compareSync(oldpassword,User.password)
            if (!matched) {
                res.status(400).send({msg:'password is wrong'})
            }
            else{
               const hashpassword= bcrypt.hashSync(NewPassword,10) 
              
               delete req.body.oldpassword
               delete req.body.NewPassword
               await users.updateOne({_id:User._id},{$set:{...req.body,password:hashpassword}})
               res.status(200).send({msg:'profile updated'})
            }
        }
        else{
            await users.updateOne({_id:User._id},{$set:{...req.body}})
            
             res.status(200).send({msg:'profile updated'})
        }
        // const updatedUser= await users.findByIdAndUpdate(id,{$set:{...req.body}},{new:true})
        
    } catch (error) {
        res.status(500).send({msg:'failed to update profil'})
    }
}

exports.getUserbyID=async(req,res)=>{
    const {id}=req.params
    try {
        const user= await users.findById(id).select('-password')
        res.status(200).send({msg:'user profil',user})
    } catch (error) {
        res.status(500).send({msg:'user not found'})
    }
}
