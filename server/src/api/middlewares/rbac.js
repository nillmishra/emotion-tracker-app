export function requireRole(roles) {
  return (req, res, next) => {
    const userRoles = req.user?.roles || [];
    if (!userRoles.some((r) => roles.includes(r))) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}