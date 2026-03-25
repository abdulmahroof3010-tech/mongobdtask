const express=require("express");
const mongoose=require("mongoose");
const authRoutes=require("./routes/authRoutes");
const userRoutes=require("./routes/userRoutes")
require("dotenv").config();

const app=express();

app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api",userRoutes)


mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("mongoDB connected"))
.catch(err=>console.log(err));

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})

