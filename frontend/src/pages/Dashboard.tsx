import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { hasRole } from '../lib/roles';

type QueueItem = {
  id: number;
  code: string;
  route?: string | null;
  queuePosition: number;
  activeWindow: boolean; // azul si true
  inRoute: boolean;
  totalSeats: number;
  occupied: number;
  available: number;
};

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();

  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<QueueItem[]>([]);
  const [busyId, setBusyId] = useState<number | null>(null);

  const dateISO = useMemo(() => new Date().toISOString(), []);

  async function fetchQueue() {
    setLoading(true);
    try {
      const { data } = await api.get<QueueItem[]>('/trufis/queue', { params: { date: dateISO } });
      setItems(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchQueue(); }, [dateISO]);

  const isSecretary = hasRole(user, 'SECRETARIA');

  async function enRuta(id: number) {
    setBusyId(id);
    try {
      await api.post(`/trufis/${id}/enroute`, { date: dateISO });
      await fetchQueue();
    } catch (e: any) {
      alert(e?.response?.data?.message ?? 'No se pudo poner EN RUTA');
    } finally {
      setBusyId(null);
    }
  }

  if (loading) return <div style={{ padding: 24 }}>Cargando…</div>;

  return (
    <div style={styles.page}>
      <div style={styles.header}><h1 style={styles.headerTitle}>TRANZ ETERAZAMA</h1></div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px 16px' }}>
        <div style={{ fontSize: 14, color: '#334155' }}>
          Sesión: <b>{user?.fullName}</b> <span style={{ color: '#64748b' }}>({user?.email})</span>
          {isSecretary && <span style={{ marginLeft: 8, color: '#059669', fontWeight: 600 }}>[SECRETARIA]</span>}
        </div>
        <button onClick={logout} style={styles.btnGhost}>Cerrar sesión</button>
      </div>

      <div style={styles.list}>
        {items.map((it) => {
          const isBlue = it.activeWindow === true;
          const isFull = it.available <= 0;

          return (
            <div key={it.id} style={{ ...styles.card, ...(isBlue ? styles.cardBlue : styles.cardRed) }}>
              <div style={styles.cardLeft}>
                <div style={styles.rowTitle}><span style={styles.badge}>lista #{it.queuePosition}</span></div>
                <div style={{ fontSize: 12, color: '#0F172A' }}>
                  <span style={{ color: '#64748b' }}>cantidad de asientos: </span><b>{it.totalSeats}</b>
                </div>
              </div>

              <div style={styles.cardCenter}>
                {!isBlue ? <LockIcon /> : null}
                {isSecretary && isBlue && isFull && (
                  <button
                    onClick={() => enRuta(it.id)}
                    disabled={busyId === it.id}
                    style={styles.btnPrimary}
                    title="Poner EN RUTA y rotar cola"
                  >
                    {busyId === it.id ? 'Procesando…' : 'EN RUTA'}
                  </button>
                )}
              </div>

              <div style={styles.cardRight}>
                <div style={{ fontSize: 12, marginBottom: 6 }}>
                  <span style={{ color: '#64748b' }}>tipo de movilidad:</span> <b>trufi búfalo</b>
                </div>
                <div style={styles.legendRow}><span style={{ fontSize: 12 }}>asientos disponibles</span><span style={styles.squareGreen} /></div>
                <div style={styles.legendRow}><span style={{ fontSize: 12 }}>asientos ocupados</span><span style={styles.squareRed} /></div>
                <div style={{ marginTop: 8, fontSize: 12, color: '#0F172A' }}>
                  <span style={{ color: '#64748b' }}>disponibles: </span><b>{it.available}</b> &nbsp;
                  <span style={{ color: '#64748b' }}>ocupados: </span><b>{it.occupied}</b>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const LockIcon: React.FC = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#0f172a' }}>
    <path d="M17 8V7a5 5 0 10-10 0v1H5a1 1 0 00-1 1v11a1 1 0 001 1h14a1 1 0 001-1V9a1 1 0 00-1-1h-2zm-8 0V7a3 3 0 116 0v1H9zm3 5a1.5 1.5 0 011.5 1.5c0 .64-.402 1.185-.964 1.391L13 18h-2l.464-2.109A1.5 1.5 0 0112 13z" />
  </svg>
);

const styles: Record<string, React.CSSProperties> = {
  page: { background: '#f5f7fa', minHeight: '100vh' },
  header: { background: '#145a54', height: 88, display: 'flex', alignItems: 'center', padding: '0 16px', borderRadius: 8, margin: 16 },
  headerTitle: { color: 'white', fontWeight: 700, letterSpacing: 1, margin: 0 },
  list: { display: 'flex', flexDirection: 'column', gap: 12, padding: '0 16px 24px' },
  card: { display: 'grid', gridTemplateColumns: '1fr 160px 1fr', alignItems: 'center', borderRadius: 8, padding: 16, color: 'white' },
  cardBlue: { background: '#3B82F6' },
  cardRed: { background: '#EF4444' },
  cardLeft: { display: 'flex', flexDirection: 'column', gap: 8 },
  cardCenter: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 },
  cardRight: { justifySelf: 'end' },
  rowTitle: { fontSize: 13, marginBottom: 6 },
  badge: { display: 'inline-block', background: 'rgba(255,255,255,0.2)', padding: '4px 8px', borderRadius: 6 },
  legendRow: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 },
  squareGreen: { width: 14, height: 14, background: '#22c55e', borderRadius: 2, border: '1px solid rgba(0,0,0,.15)' },
  squareRed: { width: 14, height: 14, background: '#ef4444', borderRadius: 2, border: '1px solid rgba(0,0,0,.15)' },
  btnGhost: { background: 'transparent', border: '1px solid #cbd5e1', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', color: '#0f172a' },
  btnPrimary: { background: '#14532d', border: 'none', borderRadius: 10, padding: '8px 12px', color: '#fff', fontWeight: 700, cursor: 'pointer' }
};

export default Dashboard;
