const mongoose = require('mongoose')

const scoreSchema = new mongoose.Schema({
    jenis: {
        type:String,
        enum:['Sumatif 1','Formatif 1','Sumatif 2','Formatif 2'],
        required:true
    },
    nilai: {
        type:Number,
        required:true
    },
    student_id: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Student',
        required:true
    },
    subject_id: {
        type:mongoose.Schema.Types.ObjectId,
        ref:'Subject',
        required:true
    }
})

module.exports = mongoose.model("Score",scoreSchema)