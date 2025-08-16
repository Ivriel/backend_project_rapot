const Score = require("../models/scoreModel")
const Student = require("../models/studentModel")
const Subject = require("../models/subjectModel")

const scoreController = {
    getAllScoreByStudentId:async(req,res)=> {
        try {
            const studentId = req.params.id
            const siswa = await Student.findById(studentId)
            console.log(siswa)
            if(siswa) {
                const nilai = await Score.find({student_id:studentId}).populate('student_id','nama').populate('subject_id','nama')
                res.status(200).json(nilai)
            } else {
                res.status(404).send("Tidak ditemukan siswa")
            }
        } catch (error) {
            console.error("Error fetching score: ",error)
            res.status(500).send("Internal server error")
        }
    },
    getScoreByUserId:async(req,res)=> {
      try {
        const userId = req.user.id
        const siswa = await Student.findOne({userId:userId})

        if(siswa) {
            const nilai = await Score.find({student_id:siswa._id}).populate('student_id','nama').populate('subject_id','nama')
            res.status(200).json(nilai)
        } else {
            res.status(404).send("Tidak ditemukan siswa")
        }


      } catch (error) {
        console.error("Error fetching score: ",error)
        res.status(500).send("Internal server error")
      }  
    },
    createScore:async(req,res)=> {
        try {
            const studentId = req.params.id
            const student = await Student.findById(studentId)
            if(student) {
                const {subject_id, nilai,jenis} = req.body
                const subject = await Subject.findById(subject_id)
                if(subject) {
                    const score = new Score({
                        student_id:studentId,
                        subject_id:subject_id,
                        nilai:nilai,
                        jenis:jenis
                    })
                    await score.save()
                    res.status(201).json(score)
                } else {
                    res.status(404).send("Tidak ditemukan mata pelajaran")
                }
            }} catch (error) {
                console.error("Error creating score:",error)
                res.status(500).send("Internal Server Error")
                }
    },
    updateScore:async(req,res)=> {
        try {
            const studentId = req.params.id
            const student = await Student.findById(studentId)
            if(student){
                const {subject_id,nilai,jenis} = req.body
                const score = await Score.findOneAndUpdate({student_id:studentId},{$set:{nilai:nilai,jenis:jenis}})
                if(score){
                    res.status(200).json(score)
                } else {
                    res.status(404).send("Tidak ditemukan score")
                }
            }
        } catch (error) {
            console.error("Error updating score:",error)
            res.status(500).send("Internal Server Error")
        }
    },
    deleteScoreById:async(req,res)=> {
        try {
            const scoreId = req.params.id
            const score = await Score.findByIdAndDelete(scoreId)
            if(score){
                res.status(200).json(score)
            } else {
                res.status(404).send("Tidak ditemukan score")
            }
        } catch (error) {
            console.error("Error deleting score:",error)
            res.status(500).send("Internal Server Error")
        }
    },
    deleteAllScore:async(req,res)=> {
        try {
            const studentId= req.params.id
            const student = await Student.findById(studentId)
            if(student){
                const scores = await Score.deleteMany({student_id:studentId})
                if(scores){
                    res.status(200).json(scores)
                } else {
                    res.status(404).send("Tidak ditemukan score")
                }
            }
        } catch (error) {
            console.error("Error deleting score: ",error)
            res.status(500).send("Internal server error")
        }
    }
}

module.exports = scoreController