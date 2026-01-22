import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import logoImage from '../assets/Logo.png'
import bannerImage from '../assets/baner.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div style={{ 
      backgroundImage: `url(${bannerImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      padding: '20px 24px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    }}>
      <nav >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1400px',
          margin: '0 auto',
        }}>
          {/* Logo */}
          <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none' }}>
            <img 
              src={logoImage} 
              alt="Los Simpsons" 
              style={{
                height: '60px',
                width: 'auto',
              }}
            />
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex" style={{ gap: '8px' }}>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '500',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                color: isActive ? '#1e3a8a' : '#64748b',
                position: 'relative',
                borderBottom: isActive ? '3px solid #1e3a8a' : '3px solid transparent',
              })}
            >
              Personajes
            </NavLink>

            <NavLink
              to="/episodes"
              style={({ isActive }) => ({
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '500',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                color: isActive ? '#1e3a8a' : '#64748b',
                position: 'relative',
                borderBottom: isActive ? '3px solid #1e3a8a' : '3px solid transparent',
              })}
            >
              Episodios
            </NavLink>

            <NavLink
              to="/locations"
              style={({ isActive }) => ({
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: '500',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                color: isActive ? '#1e3a8a' : '#64748b',
                position: 'relative',
                borderBottom: isActive ? '3px solid #1e3a8a' : '3px solid transparent',
              })}
            >
              Ubicaciones
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
            style={{
              fontSize: '28px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#1e3a8a',
            }}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            paddingTop: '20px',
            marginTop: '20px',
            borderTop: '2px solid rgb(8, 60, 202)',
          }}>
            <NavLink
              to="/"
              onClick={() => setIsMenuOpen(false)}
              style={({ isActive }) => ({
                padding: '14px 20px',
                borderRadius: '12px',
                fontWeight: '500',
                textDecoration: 'none',
                backgroundColor: isActive ? 'rgba(66, 179, 240, 0.32)' : 'transparent',
                color: isActive ? '#1e3a8a' : '#64748b',
                borderLeft: isActive ? '4px solid #1e3a8a' : '4px solid transparent',
                transition: 'all 0.3s ease',
              })}
            >
              Personajes
            </NavLink>

            <NavLink
              to="/episodes"
              onClick={() => setIsMenuOpen(false)}
              style={({ isActive }) => ({
                padding: '14px 20px',
                borderRadius: '12px',
                fontWeight: '500',
                textDecoration: 'none',
                backgroundColor: isActive ? 'rgba(66, 179, 240, 0.32)' : 'transparent',
                color: isActive ? '#1e3a8a' : '#64748b',
                borderLeft: isActive ? '4px solid #1e3a8a' : '4px solid transparent',
                transition: 'all 0.3s ease',
              })}
            >
              Episodios
            </NavLink>

            <NavLink
              to="/locations"
              onClick={() => setIsMenuOpen(false)}
              style={({ isActive }) => ({
                padding: '14px 20px',
                borderRadius: '12px',
                fontWeight: '500',
                textDecoration: 'none',
                backgroundColor: isActive ? 'rgba(66, 179, 240, 0.32)' : 'transparent',
                color: isActive ? '#1e3a8a' : '#64748b',
                borderLeft: isActive ? '4px solid #1e3a8a' : '4px solid transparent',
                transition: 'all 0.3s ease',
              })}
            >
              Ubicaciones
            </NavLink>
          </div>
        )}
      </nav>
    </div>
  )
}

export default Navbar
