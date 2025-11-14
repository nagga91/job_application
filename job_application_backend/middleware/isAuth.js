const companies=require('../models/company')
const users=require('../models/user')
const jwt=require('jsonwebtoken')
require('dotenv').config()

const isAuth=async(req,res,next)=>{
    try {
        const token= req.cookies.token
        console.log(token)
        if (!token) {
            res.status(400).send({msg:'you are not authorized'})
        }
        else{
            const decode=jwt.decode(token,process.env.SecretKey)
            // console.log("decode",decode)
            const company= await companies.findById(decode.id).select("-password")
            console.log("company",company)
            const user=await users.findById(decode.id).select('-password')
            console.log("user",user)
            if (!user && !company) {
                res.status(400).send({msg:'user not found'})
            }
            else{
                req.user=user || company
                next()
            }
        }
    } catch (error) {
        res.status(500).send({msg:'failed to decode the token',error})
    }
}

module.exports= isAuth