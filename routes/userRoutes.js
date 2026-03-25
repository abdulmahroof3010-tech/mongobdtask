const express=require("express");
const User=require("../models/user")
const auth=require("../middleware/authMiddleware")
const router=express.Router();


const multer =require("multer");


const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads/");
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+ "-" + file.originalname);
    }
});

const upload=multer({storage:storage});

router.post("/users",auth,upload.single("photo"),async(req,res)=>{

    const {name,email,username}=req.body;

    const newUser=new User({
        name,
        email,
        username,
        photo:req.file.filename
    })

    await newUser.save();

    res.json(newUser);

});

//Get all users

router.get("/users",auth,async(req,res)=>{
    const users=await User.find();

    res.json(users);
});


//Get user by id

router.get("/users/:id",auth,async(req,res)=>{
    const user=await User.findById(req.params.id);

    res.json(user);
});

//update user

router.put("/users/:id",auth,upload.single("photo"),async(req,res)=>{

    const updateData={
        name:req.body.name,
        email:req.body.email,
        username:req.body.username

    };

    if(req.file){
        updateData.photo=req.file.filename;
    }

    const user=await User.findByIdAndUpdate(
        req.params.id,
        updateData,
        {new:true}
    );

    res.json(user);
});


router.delete("/users/:id",auth,async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);

    res.json({message:"user deleted"});


});

module.exports=router;