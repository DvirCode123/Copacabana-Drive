const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const Perm = new Schema({
    fileId: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Perm', Perm);