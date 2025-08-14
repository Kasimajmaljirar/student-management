import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    regno: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, required: true },
    department: { type: String, required: true },
    batch: { type: String, required: true }
});

const Student=mongoose.model('Students',studentSchema);
export default Student;