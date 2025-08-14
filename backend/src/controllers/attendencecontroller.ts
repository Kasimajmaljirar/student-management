import { Request, Response } from "express";
import Student from "../models/studentmodel";
import Attendance from "../models/attendancemodel";

export const getAttendenceDetail=async (req:Request,res:Response):Promise<void>=>{
    try{
        const students = await Student.find({}, "regno name department batch");
        res.json(students);
    }catch(err){
        res.status(500).json({ message: "Error fetching student data", err });
    }
}
export const saveAttendance = async (req:Request,res:Response):Promise<void>=>{
    try{
        const previousRecord=  await Attendance.deleteMany({});
        const attendance = await Attendance.insertMany(req.body);
        // console.log(attendance);
        res.status(200).json({ message: "Attendance recorded successfully!"});
    }catch(err){
        res.status(500).json({ message: "Error saving attendance", err });
    }
}
export const getAttendanceRecord= async (req:Request,res:Response):Promise<void>=>{
    try{
        const records = await Attendance.find({});
        res.json(records);
    }catch(err){
        res.status(500).json({ message: "Error fetching attendance records", err });
    }
}
