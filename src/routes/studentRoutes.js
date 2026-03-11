import { Router} from "express";
import {
    addStudent,
    deleteStudent,
    updateStudent,
    findStudent,
    addScore,
    findByName, findByMinScore, countByNames
} from "../controller/studentController.js";

const router = Router();

router.post('/student', addStudent);
router.get('/student/:id', findStudent);
router.delete('/student/:id', deleteStudent);
router.patch('/student/:id', updateStudent);
router.patch('/score/student/:id', addScore);
router.get('/students/name/:name', findByName);
router.get('/students/exam/:exam/minscore/:minScore', findByMinScore);
router.get('/quantity/students', countByNames)

export default router;