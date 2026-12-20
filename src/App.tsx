import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { API_URL, getHealth } from './lib/api';

function Home() {
  const [status, setStatus] = useState('mengecek backend...');

  useEffect(() => {
    getHealth()
      .then((d) => setStatus(`Backend OK (${d.status})`))
      .catch((e) => setStatus(`Gagal konek: ${e.message}`));
  }, []);

  return (
    <div>
      <h1>TP14 Deploy</h1>
      <p>API: {API_URL}</p>
      <p>{status}</p>
    </div>
  );
}

// Halaman ini dipakai buat ngetes vercel.json (coba refresh di /login)
function Login() {
  return <h1>Halaman Login</h1>;
}

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}
