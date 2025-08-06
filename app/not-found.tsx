import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{
        fontSize: '6rem',
        fontWeight: 'bold',
        color: '#f86868',
        margin: '0',
        textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
      }}>
        404
      </h1>
      
      <h2 style={{
        fontSize: '2rem',
        color: '#979797',
        margin: '1rem 0',
        fontWeight: '300'
      }}>
        MY NEW PORTFOLIO IS COMING SOON
      </h2>
      
      <Link 
        href="/"
        style={{
          display: 'inline-block',
          padding: '12px 24px',
          backgroundColor: '#f86868',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '8px',
          fontSize: '1.1rem',
          fontWeight: '400',
          transition: 'all 0.3s ease',
          textTransform: 'uppercase',
          letterSpacing: '0.03rem'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#e55555'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = '#f86868'
          e.currentTarget.style.transform = 'translateY(0)'
        }}
      >
        Go Back Home
      </Link>
    </div>
  )
}