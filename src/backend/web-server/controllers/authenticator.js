const jwt = require("jsonwebtoken");
const key = "killYourSelf";

const isLoggedIn = (req, res, next) => {
    if (req.method === 'OPTIONS') {
        return next(); 
    }

    if (!req.headers.authorization) return res.status(401).send("authorization header required");

    const parts = req.headers.authorization.split(" ");
    if (parts.length < 2) return res.status(401).send("Invalid token format");
    
    const token = parts[1];

    try {
        const data = jwt.verify(token, key);
        req.headers["user-id"] = data.id;
        next();
    } catch (err) {
        return res.status(401).send("Invalid token");
    }
};

module.exports = { isLoggedIn };