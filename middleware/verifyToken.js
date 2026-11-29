const jwt = require("jsonwebtoken");
const verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"] || req.headers["Authentication"];
    if(!authHeader){
        return res.status(401).json({success: false, message: "Authorization header is required", data: null });
    }
    const token = authHeader.split(" ")[1];
    if(!(authHeader.startsWith("Bearer ") && token)){
        return res.status(401).json({success: false, message: "Invalid authorization format", data: null });
    }
    try {
    const currentUser = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.currentUser = currentUser;
    next();
}catch (error) {
        return res.status(401).json({success: false, message: "invalid token", data: null });
    }
}

module.exports = verifyToken;