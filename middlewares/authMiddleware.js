module.exports = {
  ensureAuth: (req, res, next) => {
    if (req.session && req.session.userId) return next();
    // For API routes, return JSON
    if (req.path.startsWith('/api/')) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    return res.redirect("/login");
  },

  ensureAdmin: (req, res, next) => {
    if (req.session && req.session.role === "admin") return next();
    // For API routes, return JSON
    if (req.path.startsWith('/api/')) {
      return res.status(403).json({ success: false, message: "Access denied. Admins only." });
    }
    return res.redirect("/login");
  },

  adminOnly: (req, res, next) => {
    if (req.session && req.session.role === "admin") {
      return next();
    } else {
      return res.status(403).json({ success: false, message: "Access denied. Admins only." });
    }
  }
};
