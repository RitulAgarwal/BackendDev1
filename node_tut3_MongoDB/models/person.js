const mongoose = require('mongoose');
const personSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 50,
    },
    age: {
        type: Number,
        min: 0,
        max: 120
    },
    work: {
        type: String,
        enum: ['chef','waiter','manager'],
        required: true
    },
    favoriteFoods: {
        type: [String],
        default: []
    }});

const Person = mongoose.model('Person', personSchema);
module.exports = Person;