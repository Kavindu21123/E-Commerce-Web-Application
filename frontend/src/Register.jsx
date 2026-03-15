import { useState } from 'react';

export default function Register({ onRegisterSuccess }) {
  const [form, setForm] = useState({
    username: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!form.email.includes('@')) {
      newErrors.email = 'Invalid email format';
    }

    if (!/^\d{10}$/.test(form.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must be exactly 10 digits';
    }

    if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' }); // Clear error on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          phoneNumber: form.phoneNumber,
          password: form.password
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage('Registration successful! Please check your email to verify your account.');
        setForm({
          username: '',
          email: '',
          phoneNumber: '',
          password: '',
          confirmPassword: ''
        });
        setErrors({});
      } else {
        setMessage(data.error || 'Registration failed');
      }
    } catch (err) {
      setMessage('Server error');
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
      padding: '30px',
      Width: '400px',
      color: '#fff',
      marginLeft: '530px'
    }}>
      <h2 style={{ color: 'black' }}>Register</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          style={{ padding: '8px', margin: '5px 0', width: '200px' }}
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        /><br />

        <input
          style={{ padding: '8px', margin: '5px 0', width: '200px' }}
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        /><br />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}<br />

        <input
          style={{ padding: '8px', margin: '5px 0', width: '200px' }}
          type="text"
          name="phoneNumber"
          placeholder="Phone Number"
          value={form.phoneNumber}
          onChange={handleChange}
          required
        /><br />
        {errors.phoneNumber && <span style={{ color: 'red' }}>{errors.phoneNumber}</span>}<br />

        <input
          style={{ padding: '8px', margin: '5px 0', width: '200px' }}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        /><br />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}<br />

        <input
          style={{ padding: '8px', margin: '5px 0', width: '200px' }}
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        /><br />
        {errors.confirmPassword && <span style={{ color: 'red' }}>{errors.confirmPassword}</span>}<br />

        <button
          type="submit"
          style={{ padding: '8px 16px', marginTop: '10px', cursor: 'pointer' }}
        >
          Register
        </button>
      </form>

      {message && (
        <p style={{
          color: message.toLowerCase().includes('success') ? 'green' : 'red',
          marginTop: '10px'
        }}>
          {message}
        </p>
      )}

      {message.includes('verify your email') && (
        <button
          onClick={onRegisterSuccess}
          style={{ padding: '6px 12px', marginTop: '10px', cursor: 'pointer' }}
        >
          Go to Login
        </button>
      )}
    </div>
    </div>
  );
}
