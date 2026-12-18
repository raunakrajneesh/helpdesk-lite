const jwt = require("jsonwebtoken");

module.exports = function authenticateToken(req, res, next) {
  const authorization = req.get("authorization");
  const match = authorization && authorization.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return res.status(401).json({ error: "Authentication token is required" });
  }

  if (!process.env.JWT_SECRET) {
    return next(new Error("JWT_SECRET is required"));
  }

  try {
    const payload = jwt.verify(match[1], process.env.JWT_SECRET);
    req.auth = {
      userId: payload.sub,
      role: payload.role,
    };
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired authentication token" });
  }
};
