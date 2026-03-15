export default function Profile({ userInfo, onClose }) {

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: '#fff',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      zIndex: 1000
    }}>
      <h2>My Profile</h2>
      <p><strong>User ID:</strong> {userInfo?.id || 'Not available'}</p>
      <p><strong>Role:</strong> {userInfo?.role || 'Not available'}</p>
      <p><strong>Email:</strong> {userInfo?.email || 'Not available'}</p>
      <p><strong>Username:</strong> {userInfo?.username || 'Not available'}</p>

      <button onClick={onClose} style={{ marginTop: '10px' }}>Close</button>
    </div>
  );
}
