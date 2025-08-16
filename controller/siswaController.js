const Student= require('../models/studentModel')
const User = require('../models/userModel')
const bcrypt = require('bcrypt')

const siswaController = {
    getAllSiswa: async(req,res)=> {
        try {
        const siswaList = await Student.find()
        res.json(siswaList)
        } catch (error) {
        console.error("Error getting student: ",error)
        res.status(500).send("Error getting student")
        }
    },
    getSiswa: async(req,res)=> {
        try {
            console.log(req.user.id)
            const userId = req.user.id
            const siswa = await Student.findOne({ userId: userId })
    
            if(!siswa) {
                return res.status(404).send("Siswa tidak ditemukan")
            }

            res.json(siswa)

        } catch (error) {
            console.error("Error getting student",error)
            res.status(500).send("Error getting student")
        }
    },
    tambahSiswa:async(req,res)=> {
        try {
            const {nama,kelas,absen,jenis_kelamin} = req.body
            
            const existingUser = await User.findOne({ username: nama });
            if (existingUser) {
                return res.status(400).send("Siswa dengan nama tersebut sudah terdaftar sebagai user.");
            }

            const hashedPassword = await bcrypt.hash(nama, 10)
            const user = new User({
                username:nama,
                password:hashedPassword,
                role:"Siswa"
            })

            await user.save()

            const siswa = new Student({
                userId: user._id,
                nama,
                kelas,
                absen,
                jenis_kelamin
            })
            await siswa.save()

            res.status(200).send("Berhasil menambahkan siswa")
        } catch (error) {
            console.error("Gagal menambahkan siswa",error)
            res.status(500).send("Gagal menambahkan siswa")
        }
    },
    updateSiswa:async(req,res)=> {
        try {
            const siswaId = req.params.id
            const {nama,kelas,absen,jenis_kelamin} = req.body

            const siswa = await Student.findById(siswaId)
            if(!siswa) {
                return res.status(404).send("Siswa tidak ditemukan!")
            }

            siswa.nama = nama || siswa.nama;
            siswa.kelas = kelas || siswa.kelas;
            siswa.absen = absen || siswa.absen;
            siswa.jenis_kelamin = jenis_kelamin || siswa.jenis_kelamin

            await siswa.save()
            res.status(200).send("Berhasil mengedit siswa")

        } catch (error) {
            console.error("Error mengupdate siswa: ",error)
            res.status(500).send("Error mengupdate siswa")
        }
    },
    deleteSiswa:async(req,res)=> {
        try {
            const siswaId = req.params.id
            const siswa = await Student.findById(siswaId)

            if(!siswa) {
                return res.status(404).send("Siswa tidak ditemukan")
            }
            
            await User.findByIdAndDelete(siswa.userId)
            await Student.findByIdAndDelete(siswaId)
            
            res.status(200).send("Berhasil menghapus siswa")

        } catch (error) {
            console.error("Error deleting siswa: ",error)
            res.status(500).send("Error deleting siswa")
        }
    }
}

module.exports = siswaController