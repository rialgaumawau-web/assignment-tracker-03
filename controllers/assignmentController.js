const Assignment = require('../models/Assignment');

exports.getAssignments = async (req, res) => {

    const assignments = await Assignment.find();

    res.render('assignments/index', {
        assignments
    });

};

exports.showAddForm = (req, res) => {

    res.render('assignments/add');

};

exports.createAssignment = async (req, res) => {

    await Assignment.create({

        course: req.body.course,
        assignmentName: req.body.assignmentName,
        dueDate: req.body.dueDate,
        status: req.body.status

    });

    res.redirect('/assignments');

};

exports.showEditForm = async (req, res) => {

    const assignment =
        await Assignment.findById(req.params.id);

    res.render('assignments/edit', {
        assignment
    });

};

exports.updateAssignment = async (req, res) => {

    await Assignment.findByIdAndUpdate(

        req.params.id,

        {
            course: req.body.course,
            assignmentName: req.body.assignmentName,
            dueDate: req.body.dueDate,
            status: req.body.status
        }

    );

    res.redirect('/assignments');

};

exports.showDeletePage = async (req, res) => {

    const assignment =
        await Assignment.findById(req.params.id);

    res.render('assignments/delete', {
        assignment
    });

};

exports.deleteAssignment = async (req, res) => {

    await Assignment.findByIdAndDelete(
        req.params.id
    );

    res.redirect('/assignments');

};