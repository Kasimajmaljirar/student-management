import express from "express";
import { getAttendenceDetail, saveAttendance, getAttendanceRecord } from "../controllers/attendencecontroller";

const router = express.Router();
router.get("/attendance",getAttendenceDetail);
router.post("/save-attendance",saveAttendance);
router.get("/attendance-records",getAttendanceRecord)

export default router;