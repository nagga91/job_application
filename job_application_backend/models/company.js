const mongoose=require('mongoose')

const CompanySchema=new mongoose.Schema({
    name:{type:String,required:true},
    phone:{type:Number,required:true},
    address:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    bio:{type:String,default:''},
    Picture:{type:String,default:'https://bcassetcdn.com/public/blog/wp-content/uploads/2022/09/01203355/blue-building-circle-by-simplepixelsl-brandcrowd.png'},
    link_facebook:{type:String,default:''},
    link_linkedin:{type:String,default:''}
},{
    timestamps:true
}
)

const companies=mongoose.model('companies',CompanySchema)

module.exports=companies
