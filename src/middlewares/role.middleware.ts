export function requireRole(...allowedRoles: string[]) {
  return (req: any, res: any, next: any) => {
    const roles = req.user.roles || [];

    const allowed = roles.some((r: string) => allowedRoles.includes(r));
    if (!allowed) {
      return res.status(403).json({ message: "Forbidden" });
    }

    next();
  };
}
