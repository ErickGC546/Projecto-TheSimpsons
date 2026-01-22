import { ChevronLeft, ChevronRight } from 'lucide-react'

const Pagination = ({ page, setPage }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          }
          50% {
            box-shadow: 0 12px 30px rgba(0,0,0,0.3);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .btn-pagination {
          animation: slideInUp 0.6s ease-out;
        }
        .btn-pagination:hover:not(:disabled) {
          animation: bounce 0.6s ease-in-out;
        }
        .btn-prev {
          position: relative;
          overflow: hidden;
        }
        .btn-prev::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.3);
          transition: left 0.5s;
        }
        .btn-prev:hover:not(:disabled)::before {
          left: 100%;
        }
        .btn-next {
          position: relative;
          overflow: hidden;
        }
        .btn-next::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.3);
          transition: left 0.5s;
        }
        .btn-next:hover::before {
          left: 100%;
        }
      `}</style>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '16px',
      }}>
        <button
          className="btn-pagination btn-prev"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          onMouseEnter={(e) => {
            if (page !== 1) {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 12px 30px rgba(37, 99, 235, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
          }}
          style={{
            padding: '12px 24px',
            background: page === 1 ? '#9ca3af' : 'linear-gradient(to right, #2563eb, #1d4ed8)',
            color: 'white',
            fontWeight: '700',
            borderRadius: '30px',
            cursor: page === 1 ? 'not-allowed' : 'pointer',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            minWidth: '120px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            justifyContent: 'center',
            border: 'none',
            opacity: page === 1 ? 0.6 : 1,
          }}
        >
          <ChevronLeft size={20} style={{ transition: 'transform 0.3s' }} />
          Anterior
        </button>
        <button
          className="btn-pagination btn-next"
          onClick={() => setPage(page + 1)}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 12px 30px rgba(249, 115, 22, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
          }}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(to right, #f97316, #ea580c)',
            color: 'white',
            fontWeight: '700',
            borderRadius: '30px',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            minWidth: '130px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            justifyContent: 'center',
            border: 'none',
          }}
        >
          Siguiente
          <ChevronRight size={20} style={{ transition: 'transform 0.3s' }} />
        </button>
      </div>
    </div>
  )
}

export default Pagination
