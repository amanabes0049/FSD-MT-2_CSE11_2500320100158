const express=require('express');
module.exports=function(Model,fields,canDelete){
 const router=express.Router();
 const pick=body=>Object.fromEntries(fields.filter(k=>Object.hasOwn(body,k)).map(k=>[k,body[k]]));
 router.param('id',(req,res,next,id)=>/^[a-f\d]{24}$/i.test(id)?next():res.status(400).json({message:'Invalid ID'}));
 router.post('/',async(req,res,next)=>{try{res.status(201).json({data:await Model.create(pick(req.body))})}catch(e){next(e)}});
 router.get('/',async(req,res,next)=>{try{res.json({data:await Model.find().sort({createdAt:-1})})}catch(e){next(e)}});
 router.get('/:id',async(req,res,next)=>{try{const data=await Model.findById(req.params.id);data?res.json({data}):res.status(404).json({message:'Record not found'})}catch(e){next(e)}});
 router.put('/:id',async(req,res,next)=>{try{const data=await Model.findByIdAndUpdate(req.params.id,pick(req.body),{new:true,runValidators:true});data?res.json({data}):res.status(404).json({message:'Record not found'})}catch(e){next(e)}});
 router.delete('/:id',async(req,res,next)=>{try{if(canDelete)await canDelete(req.params.id);const data=await Model.findByIdAndDelete(req.params.id);data?res.json({message:'Deleted successfully'}):res.status(404).json({message:'Record not found'})}catch(e){next(e)}});
 return router;
};
