const checkSession = (req,res,next) => {
    if(req.session && req.session.user) {
        next()
    } else {
        res.status(500).send("Login terlebih dahulu")
    }
}

module.exports = checkSession