import { Router } from 'express';
import { body } from 'express-validator';
import { login, register, me } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate';
import { requireAuth } from '../middlewares/auth';
import { loginLimiter, registerLimiter } from '../middlewares/rateLimit';

const router = Router();

const emailRule = body('email').isEmail().withMessage('Email inválido').normalizeEmail();
const passRule = body('password').isString().isLength({ min: 6 }).withMessage('Password mínimo 6');

router.post(
  '/register',
  registerLimiter,
  [emailRule, passRule, body('fullName').isString().isLength({ min: 2 }).withMessage('Nombre requerido')],
  validate,
  register
);

router.post('/login', loginLimiter, [emailRule, passRule], validate, login);
router.get('/me', requireAuth, me);

export default router;
