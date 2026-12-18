require('dotenv').config();
const m=require('mongoose'),app=require('./app');
m.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/hotel_booking').then(()=>app.listen(process.env.PORT||5000,()=>console.log('API running on port '+(process.env.PORT||5000)))).catch(e=>{console.error(e.message);process.exit(1)});
