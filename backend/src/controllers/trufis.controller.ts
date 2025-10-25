import { Request, Response } from 'express';
import { Trufi, Seat, Reservation } from '../db/models';

export const listTrufis = async (_req: Request, res: Response) => {
  const trufis = await Trufi.findAll({
    where: { active: true },
    attributes: ['id', 'code', 'route', 'active']
  });
  res.json(trufis);
};

export const listSeatsByTrufi = async (req: Request, res: Response) => {
  const trufiId = Number(req.params.trufiId);
  const dateParam = req.query.date as string | undefined;

  const seats = await Seat.findAll({
    where: { trufiId },
    attributes: ['id', 'trufiId', 'number', 'available']
  });

  if (!dateParam) return res.json(seats);

  const date = new Date(dateParam);
  if (isNaN(date.getTime())) return res.status(400).json({ message: 'date inválido' });

  const reserved = await Reservation.findAll({
    where: { trufiId, date },
    attributes: ['seatId']
  });
  const reservedSet = new Set(reserved.map(r => r.get('seatId') as number));

  const result = seats.map(s => ({
    id: s.id, trufiId: s.trufiId, number: s.number, available: s.available,
    reserved: reservedSet.has(s.id)
  }));

  res.json(result);
};
