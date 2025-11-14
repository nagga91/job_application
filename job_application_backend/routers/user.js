const express=require('express')
const { Signup, SignIn, UpdateUser, getUserbyID } = require('../controllers/user')
const isAuth = require('../middleware/isAuth')
const userRouter=express.Router()

userRouter.post('/signup',Signup)
userRouter.post('/login',SignIn)
userRouter.put('/update/:id',isAuth,UpdateUser)
userRouter.get('/getcurrent',isAuth,(req,res)=>{
    const user= req.user
    res.status(200).send({msg:'user connected',user})
})
userRouter.get('/getuser/:id',isAuth,getUserbyID)

module.exports=userRouter