import { useState } from 'react';
import { Link } from 'react-router-dom';


export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
  onLogin(data.accessToken, data.refreshToken, data.role);
} else {
  setError(data.error || 'Login failed');
}




    } catch (err) {
      setError('Server error');
    }
  };

  return (

    <div

    style={{
        backgroundImage: "url('/login.png')",
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        height: '100vh',            // ✅ Full height of viewport
        width: '100vw',             // ✅ Full width of viewport
        margin: 0,
        padding: 0,
        overflow: 'hidden',         // Optional: Prevent scrollbars
        //color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        textAlign: 'center'
      }}
    
    >
    <div style={{
  background: 'rgba(255, 255, 255, 0.15)',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  borderRadius: '10px',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  padding: '60px',
  Width: '400px',
  height:'300px',
  marginLeft: '400px',
  color: '#fff',
  
  
  
}}>
  <h2 style={{ color:'black',textAlign: 'center', marginBottom: '20px' }}>Login</h2>

  <form onSubmit={handleSubmit} autoComplete="off">
    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
      autoComplete="off"
      style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
    />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
      autoComplete="new-password"
      style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
    />

    <button
      type="submit"
      style={{
    width: '70px',
    padding: '10px',
    backgroundColor: '#d3d3d3', // light grey
    color: '#333',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    display: 'block',
    margin: '20px auto'
  }}
    >
      Login
    </button>
  </form>

  {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}

  <p style={{ marginTop: '10px' }}>
    <Link to="/forgot-password">Forgot Password?</Link>
  </p>

  <p style={{ color: 'black', marginTop: '10px' }}>Don't have an account? <Link to="/register">Register</Link></p>
</div>
</div>
  );
}