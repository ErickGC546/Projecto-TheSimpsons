import { useState } from 'react'
import { Search } from 'lucide-react'

const SearchBar = ({ onSearch, placeholder = 'Buscar...' }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(searchTerm)
  }

  const handleChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '700px' }}>
      <div style={{
        position: 'relative',
        boxShadow: isFocused ? '0 8px 24px rgba(30, 58, 138, 0.2)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
        borderRadius: '16px',
        transition: 'all 0.3s ease',
        transform: isFocused ? 'translateY(-2px)' : 'translateY(0)',
      }}>
        <div style={{
          position: 'absolute',
          left: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: isFocused ? '#1e3a8a' : '#64748b',
          transition: 'color 0.3s ease',
          display: 'flex',
          alignItems: 'center',
        }}>
          <Search size={22} strokeWidth={2.5} />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          placeholder={placeholder}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            width: '100%',
            padding: '16px 20px 16px 56px',
            borderRadius: '16px',
            border: isFocused ? '2px solid #1e3a8a' : '2px solid #e2e8f0',
            fontSize: '17px',
            outline: 'none',
            transition: 'all 0.3s ease',
            backgroundColor: 'white',
            color: '#1e3a8a',
            fontWeight: '500',
          }}
        />
      </div>
    </form>
  )
}

export default SearchBar
