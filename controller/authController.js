const User = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {add} = require('../middleware/blacklistToken')

const authController = {
    register: async(req,res)=> {
        try {
            console.log('Register request received')
            console.log('Request body:', req.body)
            console.log('Content-Type:', req.headers['content-type'])

            const {username, password, role} = req.body
            
            if (!username || !password || !role) {
                console.log('Missing fields:', { username: !!username, password: !!password, role: !!role })
                return res.status(400).send("Semua field harus diisi")
            }

            const existingUser = await User.findOne({username: username})
            if(existingUser){
                return res.status(400).send("Username sudah digunakan")
            }

            const hashedPassword = await bcrypt.hash(password, 10)

            // Buat user baru
            const newUser = new User({
                username,
                password: hashedPassword,
                role
            })

            await newUser.save()
            res.status(200).send("Berhasil register")
        } catch (error) {
            console.error('Register error:', error)
            res.status(500).send("Terjadi kesalahan saat registrasi")
        }
    },
    login: async(req,res)=> {
        try {
            const {username,password} = req.body

            const user = await User.findOne({"username":username})
            if(!user) {
                return res.status(400).send("username atau password salah")
            } 

            const validPassword = await bcrypt.compare(password, user.password)
            if(!validPassword) {
                return res.status(400).send("Username atau password salah")
            }

            // Buat payload JWT dengan role dan informasi user lainnya
            const payload = {
                id: user._id,
                username: user.username,
                role: user.role
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRE})
            
            return res.status(200).json({message:"Berhasil login",token,payload})
        } catch (error) {
            console.error(error)
            res.status(500).send("Terjadi kesalahan saat login")
        }
    },
    logout:async(req,res) => {
        const token = req.headers['authorization']?.split(' ')[1]
        if(token){
            add(token)
        }
        res.status(200).json({message:"berhasil logout"})
    }
}

module.exports = authController