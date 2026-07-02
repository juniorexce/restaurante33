import { Router } from 'express';
import {
  createReservation,
  getReservations,
  getReservationById,
  updateReservationStatus,
} from '../controllers/reservationController.js';

const router = Router();

router.get('/', getReservations);
router.get('/:id', getReservationById);
router.post('/', createReservation);
router.patch('/:id', updateReservationStatus);

export default router;
