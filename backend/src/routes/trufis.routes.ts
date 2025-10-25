import { Router } from 'express';
import { listTrufis, listSeatsByTrufi } from '../controllers/trufis.controller';

const router = Router();
router.get('/', listTrufis);
router.get('/:trufiId/seats', listSeatsByTrufi);
export default router;
