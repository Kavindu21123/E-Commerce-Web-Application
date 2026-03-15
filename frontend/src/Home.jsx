import React from 'react';

export default function Home() {
  return (
    <div
      style={{
        backgroundImage: "url('/home.png')",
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
      
    </div>
  );
}
