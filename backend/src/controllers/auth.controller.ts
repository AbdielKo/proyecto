import { Request, Response } from 'express';
import { User, Role } from '../db/models';
import { hash, compare } from '../utils/hash';
import { signToken } from '../utils/jwt';

/** POST /api/auth/register */
export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, fullName } = req.body as {
      email: string;
      password: string;
      fullName: string;
    };

    if (!email || !password || !fullName) {
      return res.status(400).json({ message: 'Faltan campos' });
    }

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(409).json({ message: 'Email ya registrado' });

    const user = await User.create({
      email,
      fullName,
      passwordHash: hash(password),
      active: true,
    });

    const roleRow =
      (await Role.findOne({ where: { name: 'USUARIO' } })) ||
      (await Role.create({ name: 'USUARIO' }));

    await (user as any).addRole(roleRow);

    const token = signToken({
      id: user.id,
      email: user.email,
      roles: ['USUARIO'],
    });

    return res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        roles: ['USUARIO'],
      },
    });
  } catch (err) {
    console.error('[auth.register]', err);
    return res.status(500).json({ message: 'Error al registrar' });
  }
};

/** POST /api/auth/login */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    // 👇 Fíjate en el "as: 'Roles'"
    const user = await User.findOne({
      where: { email },
      include: [{ model: Role, as: 'Roles' }],
    });

    if (!user || !compare(password, user.passwordHash)) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const roles = (user as any).Roles?.map((r: any) => r.name) ?? [];
    const token = signToken({ id: user.id, email: user.email, roles });

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        roles,
      },
    });
  } catch (err) {
    console.error('[auth.login]', err);
    return res.status(500).json({ message: 'Error al iniciar sesión' });
  }
};

/** GET /api/auth/me */
export const me = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id as number | undefined;
    if (!userId) return res.status(401).json({ message: 'No autorizado' });

    const user = await User.findByPk(userId, { include: [{ model: Role, as: 'Roles' }] });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    const roles = (user as any).Roles?.map((r: any) => r.name) ?? [];
    return res.json({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      roles,
    });
  } catch (err) {
    console.error('[auth.me]', err);
    return res.status(500).json({ message: 'Error' });
  }
};
