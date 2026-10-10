/**
 * Role-Based Authorization Middleware
 * Usage: authorize('admin', 'faculty')  →  only admins and faculty pass
 *        authorize('admin')             →  only admins pass
 */
module.exports = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Access denied. Required role(s): ${allowedRoles.join(', ')}. Your role: ${req.user.role}`
      });
    }

    next();
  };
};
