import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const nav = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await register(email, password, fullName);
      nav('/queue', { replace: true }); // entra logueado
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Error registrando usuario');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#f6f7fb' }}>
      <form onSubmit={onSubmit} style={{ width: 360, padding: 24, borderRadius: 16, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.07)' }}>
        <h2 style={{ margin: 0, marginBottom: 16, textAlign: 'center' }}>Crear cuenta</h2>

        <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>Nombre completo</label>
        <input value={fullName} onChange={e => setFullName(e.target.value)} required
          style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginBottom: 12 }} />

        <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
          style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginBottom: 12 }} />

        <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>Contraseña (mínimo 6)</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
          style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ddd', marginBottom: 16 }} />

        {error && <div style={{ color: '#c00', marginBottom: 12, fontSize: 13 }}>{error}</div>}

        <button type="submit" disabled={busy}
          style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: busy ? '#a0aec0' : '#16a34a', color: '#fff', fontWeight: 600 }}>
          {busy ? 'Creando…' : 'Crear cuenta'}
        </button>

        <p style={{ fontSize: 12, color: '#777', marginTop: 16, textAlign: 'center' }}>
          ¿Ya tienes cuenta? <Link to="/login" style={{ color: '#2563eb' }}>Inicia sesión</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
