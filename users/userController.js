import jwt from "jsonwebtoken";
import { loginUser, registerUser } from "./userService.js";
export const signup=async(req,res)=>{
    console.log('4 :', req.body);
    console.log('5 :', registerUser);
    try {
        console.log("6. inside try block")
        const createUser=await registerUser(req.body);
        console.log("9",req.body);
        console.log('10 :', createUser);

        res.json({message:"User created successfully",user:createUser})
    } catch (error) {
        res.status(500).json({message:"Error creating user",error:error.message})
    }
}

export const login=async(req,res)=>{
   try {
    const user =await loginUser(req.body);
    const token =jwt.sign({email:user.email,id:user._id},process.env.JWT_SECRET,{expiresIn:"60000s"});
    console.log("coming in backeend controller",user);
    if(!user){
      return res.status(404).json({message:"User not found"});
    }else{
      return res.json({message:"User logged in successfully",email:user.email,token:token})
    }

   } catch (error) {
    res.status(500).json({message:"Error logging in user",error:error})
      console.log("🔥 REAL LOGIN ERROR:", error);
   }
}