const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({

    course: {
        type: String,
        required: true
    },

    assignmentName: {
        type: String,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model(
    'Assignment',
    AssignmentSchema
);