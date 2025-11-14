const mongoose=require('mongoose')

const connectdb=async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/jobApplication')
        console.log('database is connected')
    } catch (error) {
        console.log('failed to connect db')
    }
}

module.exports=connectdb