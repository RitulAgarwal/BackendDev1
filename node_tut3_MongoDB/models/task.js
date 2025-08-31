const { Int32 } = require('bson');
const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
    },
    dueDate: {
        type: Date,
    },
    priority: {
        type: Int32,
        enum: [0,1,2],
        required: true
    }});

const tasks = mongoose.model('tasks', taskSchema);
module.exports = tasks;