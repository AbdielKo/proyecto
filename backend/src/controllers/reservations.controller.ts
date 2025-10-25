import { Request, Response } from 'express';
import { sequelize, Reservation, Seat } from '../db/models';

export const createReservation = async (req: Request, res: Response) => {
  const { trufiId, seatId, date } = req.body;
  const userId = (req as any).user?.id;

  const trx = await sequelize.transaction();
  try {
    const seat = await Seat.findOne({
      where: { id: seatId, trufiId },
      transaction: trx,
      lock: trx.LOCK.UPDATE
    });
    if (!seat) {
      await trx.rollback();
      return res.status(404).json({ message: 'Asiento no existe' });
    }

    const exists = await Reservation.findOne({
      where: { trufiId, seatId, date },
      transaction: trx,
      lock: trx.LOCK.UPDATE
    });
    if (exists) {
      await trx.rollback();
      return res.status(409).json({ message: 'Asiento ya reservado' });
    }

    const reservation = await Reservation.create(
      { userId, trufiId, seatId, date, status: 'PENDING' },
      { transaction: trx }
    );
    await trx.commit();
    res.status(201).json({ reservation });
  } catch (e) {
    await trx.rollback();
    res.status(500).json({ message: 'Error creando reserva' });
  }
};

export const getMyReservations = async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const items = await Reservation.findAll({
    where: { userId },
    order: [['date', 'DESC']]
  });
  res.json(items);
};

export const cancelReservation = async (req: Request, res: Response) => {
  const userId = (req as any).user?.id;
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: 'id inválido' });

  const reservation = await Reservation.findOne({ where: { id, userId } });
  if (!reservation) return res.status(404).json({ message: 'Reserva no encontrada' });

  reservation.status = 'CANCELLED';
  await reservation.save();

  res.json({ message: 'Reserva cancelada', reservation });
};
