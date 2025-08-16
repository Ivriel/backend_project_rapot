const Mapel= require("../models/subjectModel")

const mapelController = {
    getAllMapel:async(req,res)=> {
       try {
        const mapelList = await Mapel.find()
        res.status(200).json(mapelList)
       } catch (error) {
        console.error("Error getting subjects: ",error)
        res.status(500).send("Error getting subjects")
       }
    },
    getMapel:async(req,res)=> {
        try {
            const subjectId = req.params.id
            console.log(subjectId)
            const subject = await Mapel.findById(subjectId)

            if(!subject){
                return res.status(404).send("Mata pelajaran tidak ditemukan")
            }

            res.status(200).json(subject)
        } catch (error) {
            console.error("Error getting subject")
            res.status(500).send("Internal server error")
        }
    },
    tambahMapel:async(req,res)=> {
        try {
            const {nama,guru,jam} = req.body
            const mapel = new Mapel({
                nama,
                guru,
                jam
            })
            await mapel.save()
            res.status(200).send("Successfully adding subject")
        } catch (error) {
            console.error("Error adding subject: ",error)
            res.status(500).send("Internal server error")
        }
    },
    updateMapel:async(req,res)=> {
        try {
            const subjectId = req.params.id
            const {nama,guru,jam} = req.body
            const subject = await Mapel.findById(subjectId)
            if(!subject) {
                return res.status(404).send("Mapel tidak ditemukan")
            }

            subject.nama = nama || subject.nama
            subject.guru = guru || subject.guru
            subject.jam = jam || subject.jam

            await subject.save()
            res.status(200).send("Berhasil mengedit mapel")
            
        } catch (error) {
            console.error("Error mengupdate mapel: ",error)
            res.status(500).send("Error mengupdate mapel")
        }
    },
    deleteMapel:async(req,res)=> {
        try {
            const mapelId = req.params.id
            const mapel = await Mapel.findByIdAndDelete(mapelId)

            if(mapel) {
                return res.status(200).send("Succes deleting subject")
            } else {
                return res.status(404).send("Mapel not found")
            }

        } catch (error) {
            console.error("Error deleting mapel: ",error)
            return res.status(500).send("Error deleting mapel")
        }
    }
}

module.exports = mapelController