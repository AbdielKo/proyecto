import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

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

const createPlaceholder = (pos: number): QueueItem => ({
  id: -1000 - pos,
  code: '—',
  route: null,
  queuePosition: pos,
  activeWindow: false,
  inRoute: false,
  totalSeats: 12,
  occupied: 0,
  available: 12
});

const QueuePage: React.FC = () => {
  const nav = useNavigate();
  const { logout } = useAuth();               // <-- para cerrar sesión
  const [items, setItems] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const dateISO = useMemo(() => new Date().toISOString(), []);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get<QueueItem[]>('/trufis/queue', { params: { date: dateISO } });
        data.sort((a, b) => a.queuePosition - b.queuePosition); // orden por posición
        setItems(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [dateISO]);

  const handleClick = (id: number) => {
    nav(`/trufi/${id}?date=${encodeURIComponent(dateISO)}`);
  };

  const handleLogout = () => {
    logout();                     // limpia token y user
    nav('/login', { replace: true });
  };

  if (loading) return <div style={{ padding: 24 }}>Cargando…</div>;

  const sortedItems = items;
  const totalItems = sortedItems.length;
  const phCount = Math.max(0, 7 - totalItems);
  const placeholders = Array.from({ length: phCount }, (_, k) => createPlaceholder(totalItems + k + 1));
  const rows: QueueItem[] = [...sortedItems, ...placeholders];

  return (
    <div style={styles.page}>
      {/* Header con botón Cerrar sesión en la esquina superior derecha */}
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>TRANZ ETERAZAMA</h1>
        <button onClick={handleLogout} style={styles.logoutBtn} title="Cerrar sesión">
          Cerrar sesión
        </button>
      </div>

      {/* Contenedor central como tu maqueta */}
      <div style={styles.container}>
        {rows.map((it, idx) => {
          const isBlue = idx < 3;
          const isClickable = isBlue && it.id > 0;
          return (
            <div key={`${it.id}-${idx}`} style={{ marginBottom: 10 }}>
              <button
                onClick={() => isClickable && handleClick(it.id)}
                style={{ ...styles.rowButton, cursor: isClickable ? 'pointer' : 'default' }}
                title={isClickable ? "Ver asientos" : "No disponible"}
                disabled={!isClickable}
              >
                <div style={{ ...styles.bar, ...(isBlue ? styles.blue : { ...styles.red, ...styles.unavailableBar })}}>
                  <div style={styles.barContent}>
                    <div style={styles.lineTitle}>lista #{it.queuePosition}</div>
                    <div style={styles.lineInfo}>
                      <span style={styles.muted}>cantidad de asientos:&nbsp;</span>
                      <b>{it.totalSeats}</b>
                    </div>
                    <div style={styles.lineInfo}>
                      <span style={styles.muted}>tipo de movilidad: trufi bufalo</span>
                    </div>
                  </div>
                  <div style={styles.legendContainer}>
                    <Legend />
                  </div>
                  {!isBlue && <div style={styles.lockOverlay}><LockIcon /></div>}
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* === Componentes pequeños === */
const Legend: React.FC = () => (
  <div style={styles.legendContainerInner}>
    <div style={styles.legendRow}>
      <span style={{ fontSize: 12, color: 'white' }}>asientos disponibles</span>
      <span style={styles.squareGreen} />
    </div>
    <div style={styles.legendRow}>
      <span style={{ fontSize: 12, color: 'white' }}>asientos ocupados</span>
      <span style={styles.squareRed} />
    </div>
  </div>
);

const LockIcon: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#ffffff', opacity: 0.8 }}>
    <path d="M17 8V7a5 5 0 10-10 0v1H5a1 1 0 00-1 1v11a1 1 0 001 1h14a1 1 0 001-1V9a1 1 0 00-1-1h-2zm-8 0V7a3 3 0 116 0v1H9zm3 5a1.5 1.5 0 011.5 1.5c0 .64-.402 1.185-.964 1.391L13 18h-2l.464-2.109A1.5 1.5 0 0112 13z" />
  </svg>
);

/* === Estilos === */
const styles: Record<string, React.CSSProperties> = {
  page: { background: '#ffffff', minHeight: '100vh', padding: 12 },

  header: {
    position: 'relative',            // para posicionar el botón
    background: '#145a54',
    height: 120,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    margin: '4px 4px 12px'
  },
  headerTitle: {
    color: 'white',
    fontWeight: 800,
    letterSpacing: 1,
    margin: 0,
    fontSize: 36,
    textTransform: 'uppercase'
  },
  logoutBtn: {
    position: 'absolute',
    right: 16,
    top: 16,
    padding: '8px 12px',
    borderRadius: 10,
    border: 'none',
    background: '#ef4444',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,.15)'
  },

  container: { maxWidth: 560, margin: '0 auto' },

  rowButton: { 
    width: '100%', 
    background: 'transparent', 
    border: 'none', 
    padding: 0,
    position: 'relative'
  },

  bar: {
    width: '100%', 
    minHeight: 52, 
    display: 'flex', 
    flexDirection: 'row',
    alignItems: 'center', 
    justifyContent: 'space-between',
    borderRadius: 6, 
    padding: '10px 12px',
    position: 'relative',
    overflow: 'hidden'
  },
  blue: { background: '#3B82F6' },
  red: { background: '#EF4444' },
  unavailableBar: { opacity: 0.7, cursor: 'not-allowed' },

  barContent: { 
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    textAlign: 'left'
  },

  legendContainer: { display: 'flex', alignItems: 'center', justifyContent: 'flex-end' },
  legendContainerInner: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end' },

  lineTitle: { fontSize: 12, color: 'white', marginBottom: 4, textAlign: 'left' },
  lineInfo: { fontSize: 12, color: 'white', textAlign: 'left' },
  muted: { opacity: 0.9 },

  lockOverlay: {
    position: 'absolute', top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)', zIndex: 1, pointerEvents: 'none'
  },

  legendRow: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 },
  squareGreen: { width: 14, height: 14, background: '#22c55e', borderRadius: 2, border: '1px solid rgba(0,0,0,.15)' },
  squareRed: { width: 14, height: 14, background: '#ef4444', borderRadius: 2, border: '1px solid rgba(0,0,0,.15)' },
};

export default QueuePage;
