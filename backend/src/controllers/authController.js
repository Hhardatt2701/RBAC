const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const register =async  ( req,res)=>{
  try{
const {username,password,role}= req.body;

if(!username || !password || !role) {
  return res.status(400).json({message:'Missing required fields'});
}

if(!['admin', 'editor', 'viewer'].includes(role)) {
  return res.status(400).json({message:'Invalid role'});
}

const existingUser = await User.findOne({username});
if(existingUser) {
  return res.status(400).json({message:'Username already exists'});
}

const hashedPassword= await bcrypt.hash(password,10);
const newUser=new User({
  username, password:hashedPassword, role});

await newUser.save();

res.status(201).json({message:`User ${username} registered successfully`});
  } catch(error){
    console.error('Register error:', error);
    res.status(500).json({message:'something went wrong', error: error.message});
  }
};

const login = async (req,res)=>{
  try{
const {username,password}= req.body;

if(!username || !password) {
  return res.status(400).json({message:'Missing username or password'});
}

const user=await User.findOne({username});

if(!user){
  return res.status(400).json({message:'Invalid credentials'}); 
}

const isMatch=await bcrypt.compare(password,user.password);
if(!isMatch){
  return res.status(400).json({message:'Invalid credentials'});
} 
const token=jwt.sign(
  {id:user._id, role:user.role}, process.env.JWT_SECRET,{ expiresIn:'1h'}
);
res.status(200).json({ token, user: { id: user._id, username: user.username, role: user.role } });

  }
catch(error){
    console.error('Login error:', error);
    res.status(500).json({message:'something went wrong', error: error.message});
}
};

module.exports = {register, login};