const express=require('express')
const connectdb = require('./config/config')
const CompanyRouter = require('./routers/company')
const userRouter = require('./routers/user')
const jobRouter = require('./routers/job')
const cookieParser=require('cookie-parser')
const cors=require('cors')
const app = express()
require('dotenv').config()

const port= process.env.port
app.use(express.json())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
app.use(cookieParser())


app.use('/company',CompanyRouter)
app.use('/user',userRouter)
app.use('/job',jobRouter)
app.get('/logout',(req,res)=>{
    res.clearCookie('token',{
        httpOnly:true,
        maxAge:2 * 24 * 60 * 60 * 1000
    })
    res.status(200).send({msg:'logout successfully'})
})
connectdb()

app.listen(port, ()=>{
    console.log('server is running on port: ',port)
})
