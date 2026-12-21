import { useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { Login } from '../features/auth/Login';
import { useAuth } from '../features/auth/AuthProvider';
import { PositionList } from '../features/catalog/PositionList';
import { PositionDetail } from '../features/catalog/PositionDetail';
import { demoMode, supabase } from '../services/supabase';

function DemoApp() {
  return (
    <>
      <header className="header"><Link className="brand" to="/">BJJ <span>APP</span></Link></header>
      <main className="container">
        <p className="demo-notice" role="status"><strong>Modo demostración público.</strong> Datos ficticios e ilustraciones locales; sin inicio de sesión ni conexión a Supabase.</p>
        <Routes>
          <Route path="/" element={<PositionList />} />
          <Route path="/positions/:id" element={<PositionDetail />} />
          <Route path="*" element={<p>La página solicitada no existe. <Link to="/">Ir al catálogo</Link></p>} />
        </Routes>
      </main>
    </>
  );
}

function ProtectedApp() {
  const { user, loading, error: authError } = useAuth();
  const [logoutError, setLogoutError] = useState<string | null>(null);
  if (loading) return <p role="status">Comprobando sesión...</p>;
  if (authError) return <main className="container"><p className="error" role="alert">{authError}</p><Link to="/login">Volver a iniciar sesión</Link></main>;
  if (!user) return <Navigate to="/login" replace />;

  async function logout() {
    if (!supabase) return;
    setLogoutError(null);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setLogoutError('No se pudo cerrar la sesión. Inténtalo de nuevo.');
    } catch {
      setLogoutError('No se pudo cerrar la sesión. Comprueba tu conexión.');
    }
  }

  return (
    <>
      <header className="header">
        <Link className="brand" to="/">BJJ <span>APP</span></Link>
        <button className="secondary" type="button" onClick={logout}>Cerrar sesión</button>
      </header>
      <main className="container">
        {logoutError && <p className="error" role="alert">{logoutError}</p>}
        <Routes>
          <Route path="/" element={<PositionList />} />
          <Route path="/positions/:id" element={<PositionDetail />} />
          <Route path="*" element={<p>La página solicitada no existe. <Link to="/">Ir al catálogo</Link></p>} />
        </Routes>
      </main>
    </>
  );
}

export function App() {
  if (demoMode) return <DemoApp />;
  if (!supabase) {
    return (
      <main className="container">
        <h1>Configuración necesaria</h1>
        <p>Configura la URL y la clave publicable de un proyecto Supabase autorizado según el README.</p>
        <p>No introduzcas claves secretas o de servicio en la aplicación.</p>
      </main>
    );
  }
  return <Routes><Route path="/login" element={<Login />} /><Route path="*" element={<ProtectedApp />} /></Routes>;
}
