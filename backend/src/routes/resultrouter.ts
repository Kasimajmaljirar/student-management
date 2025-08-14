import express from "express";
import { existingData,addResult,getResult,getResultById,updateResult,deleteResult } from "../controllers/resultcontroller";
const router =express.Router();

router.get('/check-student',existingData);
router.post('/results',addResult);
router.get('/results',getResult);
router.get('/results/:id',getResultById)
router.put('/results/:id',updateResult);
router.delete('/results/:id',deleteResult)

export default router;
