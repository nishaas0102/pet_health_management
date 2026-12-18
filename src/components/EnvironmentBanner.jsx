export default function EnvironmentBanner() {
  const env = import.meta.env.VITE_APP_ENV || import.meta.env.MODE;

  return (
    <div
      className="environment-banner"
      style={{
        position: 'fixed',
        bottom: '12px',
        right: '15px',
        zIndex: 9999,
        background: 'rgba(12, 16, 27, 0.95)',
        color: '#72f5d5',
        border: '1px solid #2c354b',
        padding: '8px 14px',
        borderRadius: '20px',
        fontSize: '15px',
        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.35)',
      }}
    >
      🐾 PetParadise | Environment: {env}
    </div>
  );
}