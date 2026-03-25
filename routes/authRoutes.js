const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const Admin = require("../models/admin");

const router=express.Router();

router.post("/register",async(req,res)=>{
    const {email,password}=req.body;

    const hashedPassword=await bcrypt.hash(password,10);

    const newAdmin =new Admin({
        email,
        password:hashedPassword
    });

    await newAdmin.save();

    res.json({message:"Admin registered"});

});


router.post("/login",async(req,res)=>{

    const {email,password}=req.body;

    const admin=await Admin.findOne({email});

    if(!admin){
        return  res.json({message:"Admin not found"});
    }

    const isMatch=await bcrypt.compare(password,admin.password);

    if(!isMatch){
        return res.json({message:"Wrong password"});
    }

    const token =jwt.sign({id:admin._id},process.env.JWT_SECRET);

    res.json({token});
})

module.exports=router;