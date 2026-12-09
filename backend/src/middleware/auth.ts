import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

export interface AuthUserPayload {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  role: string;
  entityId?: string | null;
}

export interface AuthRequest extends Request {
  user?: AuthUserPayload;
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ success: false, message: 'Acceso no autorizado: Token no proporcionado' });
    return;
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as AuthUserPayload;
    req.user = decoded;
    next();
  } catch {
    res.status(403).json({ success: false, message: 'Token no válido o expirado' });
  }
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction): void => {
  authenticateToken(req, res, () => {
    const role = req.user?.role;
    if (role === 'admin' || role === 'superadmin' || role === 'entity_admin') {
      next();
    } else {
      res.status(403).json({ success: false, message: 'Permiso denegado: Se requiere rol de Administrador' });
    }
  });
};

export const requireSuperAdmin = (req: AuthRequest, res: Response, next: NextFunction): void => {
  authenticateToken(req, res, () => {
    const role = req.user?.role;
    if (role === 'superadmin' || role === 'admin') {
      next();
    } else {
      res.status(403).json({
        success: false,
        message: 'Permiso denegado: Acción exclusiva del Control Maestro (Super Admin)'
      });
    }
  });
};

export const requirePortalMember = (req: AuthRequest, res: Response, next: NextFunction): void => {
  authenticateToken(req, res, () => {
    const role = req.user?.role;
    if (role === 'superadmin' || role === 'admin' || role === 'entity_admin' || role === 'collaborator') {
      next();
    } else {
      res.status(403).json({ success: false, message: 'Permiso denegado: Acceso restringido al portal' });
    }
  });
};
