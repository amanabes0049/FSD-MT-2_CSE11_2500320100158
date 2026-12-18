const m=require('mongoose');
module.exports=m.model('Room',new m.Schema({
 roomNumber:{type:String,required:true,unique:true,trim:true},
 roomType:{type:String,required:true,enum:['Single','Double','Deluxe']},
 pricePerNight:{type:Number,required:true,min:0},
 capacity:{type:Number,required:true,min:1,validate:Number.isInteger},
 amenities:[String],status:{type:String,enum:['Available','Maintenance'],default:'Available'}
},{timestamps:true}));
