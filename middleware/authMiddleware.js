const jwt =require ("jsonwebtoken");

module.exports =function (req,res,next){
    const token =req.headers.authorization;

    if(!token){
        return res.json({message:"Access denied"});

    }

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.admin=decoded;
        next()

    }
    catch(err){
        res.json({message:"Invalid token"})
    }
}