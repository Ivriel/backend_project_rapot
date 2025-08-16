const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    nama: {
        type:String,
        required:true
    },
    kelas: {
       type:String,
       enum:['VII','VIII','IX'],
       required:true
    },
    absen:{
        type:Number,
        required:true
    },
    jenis_kelamin: {
        type:String,
        enum:['Laki-laki','Perempuan'],
        required:true
    }
})

module.exports = mongoose.model("Student",studentSchema)