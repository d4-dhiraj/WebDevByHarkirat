const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

function userAuth(req,res, next){
    try{
        const token = req.cookie?.token || req.headers.token;
        if(!token){
            return res.status(401).json({
                message: "Please LogIn",
            })
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decode.id
        next();
    }catch(e){
        return res.status(403).json({
            message: "Invalid or expired token"
        })
    }
}

function adminAuth(req, res, next){
    try{
        const token = req.cookie?.adminToken || req.headers.adminToken;
        if (!token) {
            return res.status(401).json({
                message: "Admin login required",
            });
        }

        const decode = jwt.verify(token, process.env.JWT_ADMIN_SECRET);
        req.adminId = decode.id;
        next();
    } catch (e) {
        return res.status(403).json({
            message: "Invalid or expired admin token",
        });
    }
}

module.exports = {
    userAuth,
    adminAuth,
};