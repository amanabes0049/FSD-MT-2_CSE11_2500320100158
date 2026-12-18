const express=require('express');
const Room=require('./models/Room'),Customer=require('./models/Customer'),Booking=require('./models/Booking');
const crud=require('./routes/crud');
const app=express();app.use(express.json());
async function guard(field,id){if(await Booking.exists({[field]:id})){const e=new Error('Record has booking history and cannot be deleted');e.status=409;throw e}}
app.use('/api/rooms',crud(Room,['roomNumber','roomType','pricePerNight','capacity','amenities','status'],id=>guard('roomId',id)));
app.use('/api/customers',crud(Customer,['customerName','email','phone','address','idProofType'],id=>guard('customerId',id)));
app.use('/api/bookings',require('./routes/bookings'));
app.use((req,res)=>res.status(404).json({message:'Route not found'}));
app.use((e,req,res,next)=>{if(e.code===11000)return res.status(409).json({message:'Duplicate room number or email'});if(e.name==='ValidationError')return res.status(400).json({message:'Validation failed',errors:Object.values(e.errors).map(x=>x.message)});res.status(e.status||500).json({message:e.status?e.message:'Server error'})});
module.exports=app;
