export default function UnderConstruction() {
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}} />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#1a1a1a',
        color: '#ffffff',
        textAlign: 'center',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1 style={{ fontSize: '5rem', marginBottom: '2rem' }}>🚧</h1>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#ffd700' }}>
          Under Construction
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#cccccc', marginBottom: '2rem', maxWidth: '600px' }}>
          We're working hard to bring you something amazing. 
          Our website is currently under construction and will be launching soon!
        </p>
        <div style={{
          width: '300px',
          height: '20px',
          backgroundColor: '#333',
          borderRadius: '10px',
          overflow: 'hidden',
          margin: '2rem 0'
        }}>
          <div style={{
            height: '100%',
            width: '65%',
            backgroundColor: '#ffd700',
            animation: 'pulse 2s ease-in-out infinite'
          }} />
        </div>
        <p style={{ color: '#888' }}>Expected launch: Coming Soon</p>
      </div>
    </>
  );
}