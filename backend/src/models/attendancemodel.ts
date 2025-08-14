import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema({
    regno: { type: String, required: true },
    name: { type: String, required: true },
    department: { type: String, required: true },
    batch: { type: String, required: true },
    status: { type: String, enum: ["Present", "Absent"], required: true }
});
const Attendance =mongoose.model('Attendance',attendanceSchema);
export default Attendance;