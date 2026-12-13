import jwt from "jsonwebtoken";
const authMiddleware=(req,res,next)=>{
    const token =req.header("Authorization");
    if(!token){
        return  res.status(401).json({message:"Token missing"})
    }
    const tokenFromFrontend=token.split(" ")[1];
    try {
       const decodeToken=jwt.verify(tokenFromFrontend ,process.env.JWt_SECRET) 
       req.user=decodeToken;
       next()
    } catch (error) {
     return  res.status(401).json({message:"invalid or expired token"})
    }
}
export default authMiddleware;