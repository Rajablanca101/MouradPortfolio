export default function PrivatePage() {
  return (
    <iframe
      src="/Private/Index.html"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        border: 'none',
        zIndex: 9999,
      }}
      title="ROSS Space Analytics"
    />
  )
}
