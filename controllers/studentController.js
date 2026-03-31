const Student = require("../models/Student"); 
 
// CREATE 
exports.createStudent = async (req, res) => { 
    try { 
        const student = await Student.create(req.body); 
        res.status(201).json(student); 
    } catch (error) { 
        res.status(400).json({ error: error.message }); 
    } 
}; 
 
// READ ALL 
exports.getStudents = async (req, res) => { 
    const students = await Student.find(); 
    res.json(students); 
}; 
 
// READ ONE 
exports.getStudent = async (req, res) => { 
    try { 
        const student = await Student.findById(req.params.id); 
        if (!student) return res.status(404).json({ msg: "Not found" }); 
        res.json(student); 
    } catch { 
        res.status(400).json({ msg: "Invalid ID" }); 
    } 
}; 
 
// UPDATE 
exports.updateStudent = async (req, res) => { 
    try { 
        const student = await Student.findByIdAndUpdate( 
            req.params.id, 
            req.body, 
            { new: true } 
        ); 
        res.json(student); 
    } catch { 
        res.status(400).json({ msg: "Update failed" }); 
    } 
}; 
 
// DELETE 
exports.deleteStudent = async (req, res) => { 
    try { 
        await Student.findByIdAndDelete(req.params.id); 
        res.json({ msg: "Deleted successfully" }); 
    } catch { 
        res.status(400).json({ msg: "Delete failed" }); 
    } 
};