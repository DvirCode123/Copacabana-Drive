const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const File = new Schema({
    fileName: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    mimType: {
        type: String,
    },
    hostId: {
        type: String,
        required: true
    },
    parentId: {
        type: String,
        required: true
    },
    createdTime: {
        type: Date, 
        required: true
    },
    lastUpdated: {
        type: Date, 
        required: true
    },
    isTrashed: {
        type: Boolean,
        required: true
    },
    starred: {
        type: Array,
        required: true
    },
    unseen: {
        type: Array,
        required: true
    }

});

module.exports = mongoose.model('File', File);
