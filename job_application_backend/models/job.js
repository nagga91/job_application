const mongoose=require('mongoose')

const JobSchema= new mongoose.Schema({
    title:{type:String,required:true},
    location:{type:String,required:true},
    salary:{type:String}, // '1500 -> 2500'
    typeJob:{type:String,required:true}, //part-Time , Full-Time , Remote 
    requirments:{type:[String],required:true},
    CompanyID:{type:mongoose.Schema.Types.ObjectId,ref:"companies"},
    applicants:{type:[mongoose.Schema.Types.ObjectId],ref:'users'}
},
{timestamps:true})

const jobs=mongoose.model('jobs',JobSchema)

module.exports= jobs