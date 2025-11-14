const mongoose=require('mongoose')

const UserSchema=new mongoose.Schema({
    name:{type:String,required:true},
    phone:{type:Number,required:true},
    address:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    technical_Skills:{type:[String],default:[]},
    experience:{type:String,default:''},
    education:{type:String,default:''},
    summary:{type:String,default:''},
    picture:{type:String,default:'https://cdn-icons-png.flaticon.com/512/6818/6818208.png'},
    link_linkedin:{type:String,default:''},
    link_github:{type:String,default:''}
},{
    timestamps:true
}
)

const users=mongoose.model('users',UserSchema)

module.exports=users