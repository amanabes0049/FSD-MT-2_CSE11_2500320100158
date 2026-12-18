const m=require('mongoose');
module.exports=m.model('Customer',new m.Schema({
 customerName:{type:String,required:true,trim:true},
 email:{type:String,required:true,trim:true,lowercase:true,unique:true,match:/^[^\s@]+@[^\s@]+\.[^\s@]+$/},
 phone:{type:String,required:true,trim:true},
 address:{type:String,required:true,trim:true},
 idProofType:{type:String,required:true,enum:['Aadhaar','Passport','Driving Licence']}
},{timestamps:true}));
