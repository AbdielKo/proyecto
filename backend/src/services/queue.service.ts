import { Trufi } from '../db/models';

export async function initQueueIfNeeded() {
  const count = await Trufi.count();
  if (!count) return;

  // Si nadie tiene queuePosition asignado, asigna por id ascendente
  const anyAssigned = await Trufi.count({ where: { queuePosition: { ['>']: 0 as any } } as any });
  if (!anyAssigned) {
    const trufis = await Trufi.findAll({ order: [['id', 'ASC']] });
    for (let i = 0; i < trufis.length; i++) {
      trufis[i].queuePosition = i + 1;
      trufis[i].activeWindow = i < 3; // primeros 3 azules
      await trufis[i].save();
    }
  }
}
