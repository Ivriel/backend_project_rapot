const scoreController = require('../controller/scoreController')
const express =require('express')
const router = express.Router()
const verifyToken = require('../middleware/verifyToken')
const checkRole = require('../middleware/checkRole')

router.get("/list/:id",verifyToken,checkRole("Guru"),scoreController.getAllScoreByStudentId)
router.get("/detail",verifyToken,scoreController.getScoreByUserId)
router.post("/insert/:id",verifyToken,checkRole("Guru"),scoreController.createScore)
router.put("/edit/:id",verifyToken,checkRole("Guru"),scoreController.updateScore)
router.delete("/delete/:id",verifyToken,checkRole("Guru"),scoreController.deleteScoreById)
router.delete("/deleteAll/:id",verifyToken,checkRole("Guru",scoreController.deleteAllScore))
module.exports = router