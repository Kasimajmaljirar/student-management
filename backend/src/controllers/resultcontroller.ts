import { Request,Response } from "express";
import Result from "../models/resultmodel";
import Student from "../models/studentmodel";

export const existingData =async (req:Request,res:Response):Promise<void>=>{
        console.log(req.query); 
        const {regno,name}=req.query;
        if(!regno || !name ){
            res.status(400).json({ message: "Register number and name are required!" });
        }
        try{
            const existingStudent =await Student.findOne({regno,name});
            if(!existingStudent){
                res.status(404).json({message: "Student not found!" });
                return;
            }
            res.status(200).json({ message: "Student exists" });
    }catch(err){
        res.status(500).json({ message: "Database error" });
    }
}

export const addResult =async(req:Request,res:Response):Promise<void>=>{
    try{
        const result=new Result(req.body);
        await result.save();
        res.json(result);
    }catch(err){
        res.status(500).json({ message: "Error saving result" });
    }
}

export const getResult =async(req:Request,res:Response):Promise<void>=>{
    try{
        const results =await Result.find();
        res.json(results);
    }catch{
        res.status(500).json({ message: "Error fetching results" });
    }
}

export const getResultById =async(req:Request,res:Response):Promise<void>=>{
    try{
        const result =await Result.findById(req.params.id);
        if(!result){
            res.status(400).json({ message: "Student not found" });
            return;
        }
        res.json(result);
    }catch(err){
        res.status(500).json({ message: "Error fetching student", err });  
    }
}
export const updateResult =async (req:Request,res:Response):Promise<void>=>{
    try{
        const updatedResult = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedResult);
    }catch(err){
        res.status(500).json({ message: "Error updating result" });
    }
}

export const deleteResult =async (req:Request,res:Response):Promise<void>=>{
    try{
        const deleteById =await Result.findByIdAndDelete(req.params.id)
        res.json({ message: "Result deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting result" });
    }
}