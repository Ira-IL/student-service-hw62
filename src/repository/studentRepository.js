import {Student} from "../model/student.js";

const students = new Map();

export const addStudent = ({id, name, password}) => {
    if(students.has(id)) {
        return false;
    }
    students.set(id, new Student(id, name, password));
    return true;
}

export const findStudent = (id) => students.get(id)

export const deleteStudent = (id) => {
    const student = students.get(id);
    if (student) {
        students.delete(id);
        return student;
    }
}

export const updateStudent = (id, data) => {
    const student = students.get(id);
    if (student) {
        // students.set(id, {...student, ...data});
        // return students.get(id);
        Object.assign(student, data);
        return student;
    }
}

export const addScore = (id, {examName, score}) => {
    const student = students.get(id);
    if (student) {
        // Object.assign(student.scores, exam, score);
        student.scores[examName.toLowerCase()] = score;
        return student;
    }
}

export const findByName = (name) => [...students.values()].filter(student => student.name.toLowerCase() === name.toLowerCase());


export const countByNames = (names) => {
    const result = {};

    for (const name of names) {
        result[name] = [...students.values()].filter(
            student => student.name.toLowerCase() === name.toLowerCase()
        ).length;
    }

    return result;

}

export const findByMinScore = (exam, minScore) => [...students.values()].filter(student => student.scores[exam.toLowerCase()] >= minScore);

