const User=require('../models/userModel')
const jwt=require('jsonwebtoken')
// Logic for REGISTER

exports.userRegister=async(req,res)=>{
    console.log("Inside Register Function"); 
    const {username,email,password}=req.body
    try{
    const existingUser=await User.findOne({email})  
    if(existingUser){
        res.status(402).json("User already exists ...")
    }
    else{
        const newUser=new User({username,email,password})
        await newUser.save()
        res.status(200).json({message:"Register Success",newUser})
    }
}
catch(err){
    res.status(500).json(err)
}
}


exports.userLogin=async(req,res)=>{
      console.log("Inside Login Function"); 
const {email,password}=req.body
try{
    const existingUser=await User.findOne({email})
    if(existingUser){
        if(existingUser.password==password){
            // token generation
            const token=jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
            console.log(token)
            res.status(200).json({message:"Login Successful",existingUser,token})
        }
        else{
            res.status(401).json("Password Mismatch!")
        }
    }
    else{
        res.status(404).json({message:"User not Found !"})
    }
}
catch(err){
     res.status(500).json(err)
}
}

//logic for google login
exports.googleLogin=async(req,res)=>{
    console.log("Inside Google Login");
    const {email,username,password,profile}=req.body
    try{
    const existingUser=await User.findOne({email})
    if(existingUser){
            // token generation
            const token=jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
            console.log(token)
            res.status(200).json({message:"Login Successful",existingUser,token})
    }
    else{
        const newUser=new User({email,username,password,profile})
        await newUser.save()
        // token generation
         const token=jwt.sign({userMail:newUser.email,role:newUser.role},process.env.jwtKey)
            console.log(token)
        res.status(200).json({message:"Login Successful",existingUser:newUser, token})
    }
}
catch(err){
     res.status(500).json(err)
}
}

exports.getUser=async(req,res)=>{
    try{
        const users = await User.find({ role: { $ne: "Admin" } });
        
        res.status(200).json(users);
 

    }
    catch(err){
        res.status(500).json(err)
    }

}


// Update Admin Details
exports.updateAdmin=async(req,res)=>{
    console.log("Inside Update Admin");
    
    // get body
    const {username,password,bio,profile}=req.body
    // get email : payload
    const email=req.payload
    // get role :
    const role=req.role
    // update profile photo : req.file
    const uploadedProfile=req.file?req.file.filename:profile
    try{
       const updateAdmin=await User.findOneAndUpdate({email},{username,email,password,profile:uploadedProfile,bio,role},{new:true})
       await updateAdmin.save()
       res.status(200).json({message:"Updated Successfully...",updateAdmin})
    }
    catch(err){
       res.status(500).json("Err"+err)   
    }
}


exports.getAdmin=async(req,res)=>{
    try{
       const admin=await User.findOne({role:"Admin"})
       res.status(200).json(admin)
    }
    catch(err){
       res.status(500).json("Err"+err)   
    }
}

// Update User Details
exports.updateUser=async(req,res)=>{
    console.log("Inside Update Admin");
    
    // get body
    const {username,password,bio,profile}=req.body
    // get email : payload
    const email=req.payload
    // get role :
    const role=req.role
    // update profile photo : req.file
    const uploadedProfile=req.file?req.file.filename:profile
    try{
       const updateUser=await User.findOneAndUpdate({email},{username,email,password,profile:uploadedProfile,bio,role},{new:true})
       await updateUser.save()
       res.status(200).json({message:"Updated Successfully...",updateUser})
    }
    catch(err){
       res.status(500).json("Err"+err)   
    }
}


exports.getUsers = async (req, res) => {
  try {
    const email = req.payload;   

    const user = await User.findOne({ email });

    // if (!user) {
    //   return res.status(404).json("User not found");
    // }

    return res.status(200).json(user);

  } catch (err) {
    return res.status(500).json("Err " + err);
  }
};

