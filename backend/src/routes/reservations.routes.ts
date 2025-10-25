import { Router } from 'express';
import { requireAuth } from '../middlewares/auth';
import { createReservation, getMyReservations, cancelReservation } from '../controllers/reservations.controller';

const router = Router();

// Crear
router.post('/', requireAuth, createReservation);

// Listar mis reservas
router.get('/', requireAuth, getMyReservations);

// Cancelar mi reserva
router.delete('/:id', requireAuth, cancelReservation);

export default router;
