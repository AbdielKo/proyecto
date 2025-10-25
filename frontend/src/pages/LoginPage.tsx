import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || '/queue';

  const [email, setEmail] = useState('admin@eterazama.bo');
  const [password, setPassword] = useState('Admin123!');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await login(email, password);
      navigate(from, { replace: true }); // -> /queue
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Error al iniciar sesión');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f6f7fb' }}>
      <form onSubmit={onSubmit} style={{ width: 360, padding: 24, borderRadius: 16, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.07)' }}>
        <h2 style={{ margin: 0, marginBottom: 16, textAlign: 'center' }}>Eterazama — Iniciar sesión</h2>

        <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginBottom: 12 }}
        />

        <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginBottom: 16 }}
        />

        {error && <div style={{ color: '#c00', marginBottom: 12, fontSize: 13 }}>{error}</div>}

        <button
          type="submit"
          disabled={busy}
          style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: busy ? '#a0aec0' : '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
        >
          {busy ? 'Ingresando…' : 'Ingresar'}
        </button>

        <p style={{ fontSize: 12, color: '#777', marginTop: 16, textAlign: 'center' }}>
          ¿No tienes cuenta? <Link to="/register" style={{ color: '#2563eb' }}>Crear una cuenta</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
