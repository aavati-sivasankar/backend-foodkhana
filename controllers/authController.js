

const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const transporter = require("../config/mailer");


exports.register =  async(req, res) =>{
    try{
        const {name , email, password} = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message : 'User already exists'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password : hashedPassword
        });

        await newUser.save();
        res.status(201).json({
            message : 'User registered successfully'
        });

    }catch(error){
        res.status(500).json({error : error.message});
    }
};

exports.login = async(req,res)=>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user){
            res.status(400).json({
                message : "User not found"
            });
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            res.status(400).json({
                message : "Invalid password"
            });
        }
        const token = jwt.sign({
            id : user._id
        }, process.env.JWT_SECRET);

        res.status(200).json({
            token, 
            user:{
                _id : user._id,
                name : user.name,
                email : user.email
            }
        });
    }catch(error){
        res.status(500).json({error : error.message});
    }
}

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Email not registered" });
    }

    const otp = generateOTP();

    // Save OTP
    user.otp = otp;
    user.otpExpiry = Date.now() + 5 * 60 * 1000; // 5 mins

    await user.save();

    // Send Email
    await transporter.sendMail({
      from: process.env.MAIL,
      to: email,
      subject: "OTP for Password Reset",
      text: `Your OTP is ${otp}`
    });

    res.json({ message: "OTP sent to email" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 🔥 Check OTP
  if (user.otp !== otp || user.otpExpiry < Date.now()) {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }

  res.json({ message: "OTP verified" });
};



exports.resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 🔐 Hash password
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  // Update password
  user.password = hashedPassword;

  // Clear OTP
  user.otp = null;
  user.otpExpiry = null;

  await user.save();

  res.json({ message: "Password updated successfully" });
};

