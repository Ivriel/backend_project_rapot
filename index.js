const express = require('express')
const app = express()
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
require("dotenv").config()
const port = process.env.PORT
const session = require('express-session')
const siswaRoutes = require('./routes/siswaRoutes')
const mapelRoutes = require("./routes/mapelRoutes")
const scoreRoutes = require('./routes/scoreRoutes')
connectDB()

// Body parser middleware - handle both JSON and form data
app.use(express.json())
app.use(express.urlencoded({extended: true}))


// Session middleware
app.use(
    session({
        secret:'secret-key',
        resave:false,
        saveUninitialized:false,
        cookie:{
            secure:false,
            maxAge:1000 *60*60
        }
    })
)


app.use("/auth", authRoutes)
app.use("/siswa",siswaRoutes)
app.use("/mapel",mapelRoutes)
app.use("/score",scoreRoutes)

app.listen(port,()=> {
    console.log(`Server started at http://localhost:${port}`)
})