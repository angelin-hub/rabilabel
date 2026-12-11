const jwt = require("jsonwebtoken");

function getJwtSecret() {
  return (
    process.env.JWT_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    "rabis-label-dev-secret-change-in-production"
  );
}

function getTokenFromRequest(req) {
  if (req.cookies && req.cookies.token) {
    return req.cookies.token;
  }
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  return null;
}

function verifyToken(token) {
  return jwt.verify(token, getJwtSecret());
}

function signAdminToken(admin) {
  return jwt.sign(
    {
      id: String(admin._id),
      email: admin.email,
      name: admin.name,
      role: "admin",
    },
    getJwtSecret(),
    { expiresIn: "7d" }
  );
}

function requireAdmin(req, res, next) {
  const token = getTokenFromRequest(req);
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== "admin") {
      return res.status(401).json({ error: "Unauthorized" });
    }
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: "Unauthorized" });
  }
}

module.exports = {
  getJwtSecret,
  getTokenFromRequest,
  verifyToken,
  signAdminToken,
  requireAdmin,
};
