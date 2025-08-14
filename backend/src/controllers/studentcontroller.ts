import { Request, Response } from "express";

import Student from "../models/studentmodel";

export const addStudent=async (req:Request,res:Response):Promise<void>=>{
    const {regno,name,email,phone,department,batch}=req.body;
    console.log(req.body);
    
    if (!regno || !name || !email || !phone || !department || !batch) {
        res.status(400).json({ message: "All fields are required!" });
        return;
    }
    try{
        const existingStudent=await Student.findOne({$or: [{ email },{ regno }] });
        if(existingStudent){
            res.status(400).json({ message: "Student with this registration number or email already exists!" });
            return;
        }
        const student =new Student({regno, name, email, phone, department, batch});
        await student.save();
        res.status(201).json({ message: "Student added successfully!" });
    }catch(err){
        console.error("Error adding student:", err);
        res.status(500).json({ message: "Failed to add student!" }); 
    }
}

export const getStudent=async (req:Request,res:Response):Promise<void>=>{
    try{
        const students=await Student.find();
        res.status(200).json(students);
    }catch(err){
        console.error("Fetch Students Error:", err);
        res.status(500).json({ message: "Failed to fetch students!" });
    }
}

export const getStudentById= async (req:Request,res:Response):Promise<void>=>{
    try{
        const student =await Student.findById(req.params.id);
        if(!student){
            res.status(400).json({ message: "Student not found" });
            return;
        }
        res.json(student);
    }catch(err){
        res.status(500).json({ message: "Error fetching student", err });  
    }
}

export const updateStudent= async (req:Request,res:Response):Promise<void>=>{  
    try{
        const updatedStudent = await Student.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if (!updatedStudent){
            res.status(400).json({ message: "Student not found" });
            return;
        }
        res.json(updatedStudent);
    }catch(error){
        res.status(500).json({ message: "Error updating student", error });
    }
}

export const deleteStudent = async (req: Request, res: Response):Promise<void> =>  {
    try {
        const deletedStudent = await Student.findByIdAndDelete(req.params.id);
        if (!deletedStudent) {
            res.status(404).json({ message: "Student not found" });
            return;
        }
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting student", error });
    }
};
