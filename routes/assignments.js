const express = require('express');
const router = express.Router();

const assignmentController =
require('../controllers/assignmentController');

router.get('/',
    assignmentController.getAssignments);

router.get('/add',
    assignmentController.showAddForm);

router.post('/add',
    assignmentController.createAssignment);

router.get('/edit/:id',
    assignmentController.showEditForm);

router.post('/edit/:id',
    assignmentController.updateAssignment);

router.get('/delete/:id',
    assignmentController.showDeletePage);

router.post('/delete/:id',
    assignmentController.deleteAssignment);

module.exports = router;