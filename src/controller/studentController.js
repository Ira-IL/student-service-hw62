import * as repo from '../repository/studentRepository.js'

export const addStudent = (req, res) => {
    const success = repo.addStudent(req.body);
    if (success) {
        res.status(204).send();
    } else {
        res.status(409).send();
    }
}

export const findStudent = (req, res) => {
    const student = repo.findStudent(+req.params.id);
    if (student) {
        const {password, ...studentWithoutPassword} = student;
        res.json(studentWithoutPassword);
    } else {
        res.status(404).send();
    }
}

export const deleteStudent = (req, res) => {
    const student = repo.deleteStudent(+req.params.id);
    if (student) {
        const {password, ...studentWithoutPassword} = student;
        res.json(studentWithoutPassword);
    } else {
        res.status(404).send();
    }
}

export const updateStudent = (req, res) => {
    const student = repo.updateStudent(+req.params.id, req.body);
    if(student) {
        const {password, ...studentWithoutPassword} = student;
        res.json(studentWithoutPassword);
    } else {
        res.status(404).send();
    }
}

export const addScore = (req, res) => {
    const student = repo.addScore(+req.params.id, req.body);
    if (student) {
        res.status(204).send();
    } else {
        res.status(404).send();
    }
}

export const findByName = (req, res) => {
    const students = repo.findByName(req.params.name);
    if (students.length > 0) {
        const studentsWithoutPasswords = students.map(({ password, ...student }) => student);
        res.json(studentsWithoutPasswords);
    } else {
        res.status(404).send();
    }
}

export const countByNames = (req, res) => {
    let { names } = req.query;

    if (!names) {
        return res.status(404).send();
    }

    if (!Array.isArray(names)) {
        names = [names];
    }

    const result = repo.countByNames(names);
    res.json(result);
}

export const findByMinScore = (req, res) => {
    const students = repo.findByMinScore(req.params.exam, +req.params.minScore);
    if (students.length > 0) {
        const studentsWithoutPasswords = students.map(({ password, ...student }) => student);
        res.json(studentsWithoutPasswords);
    } else {
        res.status(404).send();
    }
}