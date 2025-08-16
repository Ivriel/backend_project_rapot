const mapelController = require("../controller/mapelController")
const express = require("express")
const router = express.Router()
const verifyToken = require("../middleware/verifyToken")
const checkRole = require("../middleware/checkRole")

router.get("/list",verifyToken,mapelController.getAllMapel)
router.get("/detail/:id",verifyToken,checkRole('Guru'),mapelController.getMapel)
router.post("/tambah",verifyToken,checkRole("Guru"),mapelController.tambahMapel)
router.delete("/delete/:id",verifyToken,checkRole("Guru"),mapelController.deleteMapel)
router.put("/edit/:id",verifyToken,checkRole("Guru"),mapelController.updateMapel)

module.exports = router