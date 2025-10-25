import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from '../lib/api';

type Seat = { id: number; number: number; available: boolean; reserved?: boolean };

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const SeatPage: React.FC = () => {
  const nav = useNavigate();
  const { id } = useParams(); // trufiId
  const q = useQuery();
  const dateISO = q.get('date') ?? new Date().toISOString();

  const [seats, setSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get<Seat[]>(`/trufis/${id}/seats`, { params: { date: dateISO } });
        // Asegura orden 1..N
        data.sort((a, b) => a.number - b.number);
        setSeats(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [id, dateISO]);

  const toggle = (seatId: number, disabled: boolean) => {
    if (disabled) return;
    setSelected(prev => prev.includes(seatId) ? prev.filter(x => x !== seatId) : [...prev, seatId]);
  };

  if (loading) return <div style={{ padding: 24 }}>Cargando…</div>;

  // Maqueta del tablero: 12 casillas en posiciones “aprox” como la imagen
  // 4 filas x 3 columnas con huecos controlados.
  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Trans eterazama</h2>

      <div style={styles.banner} />

      <div style={styles.boardWrapper}>
        <div style={{ textAlign: 'center', fontSize: 12, color: '#0f172a', marginBottom: 6 }}>
          <b>selecciona</b>&nbsp; asientos
        </div>

        <div style={styles.board}>
          {/* Render de 12 “slots” siguiendo un diseño fijo */}
          {Array.from({ length: 12 }, (_, i) => {
            const seat = seats[i]; // seat.number ~ i+1
            const isReserved = !!seat?.reserved || seat?.available === false;
            const isSelected = selected.includes(seat?.id);
            return (
              <div
                key={i}
                onClick={() => seat && toggle(seat.id, isReserved)}
                style={{
                  ...styles.slot,
                  ...(isReserved ? styles.slotDisabled : {}),
                  ...(isSelected ? styles.slotSelected : {}),
                }}
                title={isReserved ? 'Ocupado' : 'Disponible'}
              />
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
        <button style={styles.payBtn} onClick={() => alert(`Asientos seleccionados: ${selected.length}`)}>
          PAGAR POR QR
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
        <button style={styles.backBtn} onClick={() => nav(-1)}>← Volver</button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  page: { background: '#e5e7eb', minHeight: '100vh', padding: 16 },
  title: { textAlign: 'center', margin: '8px 0 16px', color: '#0f172a' },
  banner: { background: '#1d4ed8', height: 180, borderRadius: 4, margin: '0 auto 18px', width: '90%' },
  boardWrapper: {
    width: 360, margin: '0 auto', background: '#22a24a', borderRadius: 6, padding: 14,
    boxShadow: '0 2px 10px rgba(0,0,0,.1)',
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gridTemplateRows: 'repeat(4, 56px)',
    gap: 14,
    padding: 6,
    background: 'transparent',
  },
  slot: {
    background: 'white',
    borderRadius: 4,
    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.1)',
    cursor: 'pointer',
  },
  slotDisabled: { background: '#d1d5db', cursor: 'not-allowed' },
  slotSelected: { outline: '3px solid #fde047' },
  payBtn: {
    background: '#052e16', color: 'white', border: 'none', borderRadius: 9999, padding: '12px 22px',
    fontWeight: 700, cursor: 'pointer'
  },
  backBtn: {
    background: 'transparent', color: '#111827', border: '1px solid #9ca3af', borderRadius: 8, padding: '8px 12px',
    cursor: 'pointer'
  }
};

export default SeatPage;
