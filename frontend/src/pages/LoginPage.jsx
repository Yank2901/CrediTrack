import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/auth";

export default function LoginPage({ setToken }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const token = await login(username, password);
      localStorage.setItem("token", token);
      setToken(token);
      navigate("/operations");
    } catch (err) {
      alert("Login fallido");
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#f4f6fa',
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 4px 24px rgba(0,0,0,0.13)',
        padding: '42px 36px 32px 36px',
        width: '100%',
        maxWidth: 420,
        margin: '0 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <h2 style={{
          color: '#225a8c',
          fontWeight: 700,
          fontSize: '2rem',
          marginBottom: 28,
          letterSpacing: 1,
          fontFamily: 'Segoe UI, Arial, sans-serif',
        }}>Login</h2>
        <input
          placeholder="Usuario"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 8,
            border: '1px solid #bbb',
            marginBottom: 18,
            fontSize: 17,
            fontFamily: 'Segoe UI, Arial, sans-serif',
            background: '#f4f6fa',
          }}
        />
        <input
          placeholder="Contraseña"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 8,
            border: '1px solid #bbb',
            marginBottom: 18,
            fontSize: 17,
            fontFamily: 'Segoe UI, Arial, sans-serif',
            background: '#f4f6fa',
          }}
        />
        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: '12px',
            borderRadius: 8,
            border: 'none',
            background: '#357ABD',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '1.08rem',
            cursor: 'pointer',
            marginBottom: 18,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            transition: 'background 0.2s',
          }}
          onMouseOver={e => e.currentTarget.style.background = '#225a8c'}
          onMouseOut={e => e.currentTarget.style.background = '#357ABD'}
        >Login</button>
        <p style={{ fontSize: '1rem', color: '#333a44', marginTop: 8 }}>
          ¿No tienes cuenta?{' '}
          <Link to="/register" style={{ color: '#357ABD', textDecoration: 'underline', fontWeight: 500 }}>Regístrate</Link>
        </p>
      </div>
    </div>
  );
}
