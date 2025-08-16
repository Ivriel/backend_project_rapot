const siswaController = require('../controller/siswaController')
const express = require('express')
const router = express.Router()
const verifyToken = require("../middleware/verifyToken")
const checkRole = require("../middleware/checkRole")


router.get('/list', verifyToken, checkRole('Guru'), siswaController.getAllSiswa)
router.get('/dashboard', verifyToken, siswaController.getSiswa)
router.post("/tambah", verifyToken, checkRole('Guru'), siswaController.tambahSiswa)
router.put("/edit/:id",verifyToken,checkRole('Guru'),siswaController.updateSiswa)
router.delete("/delete/:id",verifyToken,checkRole('Guru'),siswaController.deleteSiswa)
module.exports = router