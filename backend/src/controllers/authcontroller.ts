import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/usermodel";
import jwt from "jsonwebtoken";

export const registerUser = async (req: Request, res: Response): Promise<void> => {
    try{
        const { username, email, password } = req.body;
        console.log(req.body);
        if (!username || !email || !password) {
            res.status(400).json({ message: "All fields are required" });
            return;
        }
        
        const existingUser=await User.findOne({email});
        if(existingUser){
            res.status(400).json({message:"User already exist..!"});
            return;
        }
        const hashPassword=await bcrypt.hash(password,10);
        const newUser=new User({username,email,password:hashPassword});
        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
}
export const loginUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;
        console.log("Login Request:", req.body);

        if (!email || !password) {
            res.status(400).json({ message: "Email and password are required" });
            return;
        }

        const user = await User.findOne({ email });
        if (!user) {
            res.status(400).json({ message: "User not found" });
            return;
        }
    
        const checkPassword = await bcrypt.compare(password, user.password);
        if (!checkPassword) {
            res.status(400).json({ message: "Invalid password" });
            return;
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, { expiresIn: "1h" });
        res.status(200).json({ message: "Login successful", token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};