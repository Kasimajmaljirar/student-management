import express from "express";
import { 
    addStudent,
    getStudent, 
    getStudentById,
    updateStudent,
    deleteStudent} from "../controllers/studentcontroller";
const router =express.Router();

router.post('/students',addStudent);
router.get('/students',getStudent);
router.get("/students/:id",getStudentById);
router.put('/students/:id',updateStudent);
router.delete('/students/:id',deleteStudent);



export default router;