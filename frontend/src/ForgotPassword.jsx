import { useNavigate } from 'react-router-dom';
import { useState } from 'react';


export default function ForgotPassword() {
    const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage('Password reset link sent to your email.');
        setEmail('');   // <-- Clear the email field

        // Redirect after 2 seconds
        setTimeout(() => {
          navigate('/login');
        }, 2000);



      } else {
        setMessage(data.error || 'Error sending reset link.');
      }
    } catch (err) {
      setMessage('Server error');
    }
  };

  return (
    <div style={{
  background: 'rgba(255, 255, 255, 0.15)',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  backdropFilter: 'blur(8px)',
  WebkitBackdropFilter: 'blur(8px)',
  borderRadius: '10px',
  border: '1px solid rgba(255, 255, 255, 0.18)',
  padding: '60px',
  Width: '400px',
  height:'200px',
  marginLeft: '500px',
  color: '#fff',
  
  
  
}}>
      <h2 style={{color:'black'}}>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br />
        <button type="submit">Send Reset Link</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
