const m=require('mongoose');
module.exports=m.model('Booking',new m.Schema({
 customerId:{type:m.Schema.Types.ObjectId,ref:'Customer',required:true},
 roomId:{type:m.Schema.Types.ObjectId,ref:'Room',required:true},
 checkInDate:{type:Date,required:true},checkOutDate:{type:Date,required:true},
 numberOfGuests:{type:Number,required:true,min:1,validate:Number.isInteger},
 totalAmount:{type:Number,required:true,min:0},
 bookingStatus:{type:String,enum:['Confirmed','Cancelled'],default:'Confirmed'},
 bookingDate:{type:Date,default:Date.now}
}));
