
const Footer = () => {
  const styles = `
    @keyframes textGlow {
      0%, 100% {
        text-shadow: 0 0 5px rgba(120, 132, 206, 0.5);
      }
      50% {
        text-shadow: 0 0 15px rgba(120, 132, 206, 0.8), 0 0 25px rgba(120, 132, 206, 0.6);
      }
    }

    @keyframes shimmer {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.8;
      }
    }

    .footer-text {
      animation: textGlow 3s ease-in-out infinite, shimmer 4s ease-in-out infinite;
      transition: transform 0.3s ease;
    }

    .footer-text:hover {
      transform: scale(1.05);
    }

    @media (max-width: 768px) {
      .footer-text {
        font-size: 0.875rem;
        padding: 0 10px;
      }
    }

    @media (max-width: 480px) {
      .footer-text {
        font-size: 0.75rem;
        padding: 0 5px;
      }
    }
  `;

  return (
    <>
      <style>{styles}</style>
      <footer style={{
        backgroundColor: '#020617',
        borderTop: '1px solid rgba(55, 65, 81, 0.5)',
        padding: '20px 10px',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '100%' }}>
          <p className="footer-text" style={{ 
            color: '#78849ceb', 
            fontSize: '1rem',
            margin: '0',
            letterSpacing: '0.05em',
          }}>
            Esta pagina esta desarrollado por Erick. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;