const mongoose = require('mongoose')

const subjectSchema = new mongoose.Schema({
    nama: {
        type:String,
        required:true
    },
    guru: {
        type:String,
        required:true
    },
    jam: {
        type:Number,
        required:true
    }
})

module.exports = mongoose.model('Subject',subjectSchema)