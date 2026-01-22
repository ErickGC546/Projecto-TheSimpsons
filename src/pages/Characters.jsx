import { useEffect, useState } from 'react'
import { getCharacters } from '../services/simpsonsApi'
import CharacterCard from '../components/CharacterCard'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'
import { Users } from 'lucide-react'

const Characters = () => {
  const [characters, setCharacters] = useState([])
  const [allCharacters, setAllCharacters] = useState([])
  const [filteredCharacters, setFilteredCharacters] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searching, setSearching] = useState(false)

  // Cargar datos de la página actual
  useEffect(() => {
    if (!searchTerm) {
      setLoading(true)
      getCharacters(page).then(data => {
        setCharacters(data.results)
        setLoading(false)
      })
    }
  }, [page, searchTerm])

  // Cargar todos los personajes cuando se busca
  useEffect(() => {
    const loadAllCharacters = async () => {
      if (searchTerm) {
        setSearching(true)
        try {
          // Cargar múltiples páginas (ajusta el número según sea necesario)
          const promises = []
          for (let i = 1; i <= 10; i++) { // Cargar primeras 10 páginas
            promises.push(getCharacters(i))
          }
          const results = await Promise.all(promises)
          const all = results.flatMap(result => result.results || [])
          setAllCharacters(all)
        } catch (error) {
          console.error('Error loading characters:', error)
        } finally {
          setSearching(false)
        }
      }
    }
    loadAllCharacters()
  }, [searchTerm])

  // Filtrar personajes
  useEffect(() => {
    if (searchTerm && allCharacters.length > 0) {
      const filtered = allCharacters.filter(character =>
        character.name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredCharacters(filtered)
    } else if (searchTerm) {
      setFilteredCharacters([])
    }
  }, [searchTerm, allCharacters])

  const displayCharacters = searchTerm ? filteredCharacters : characters
  const isLoading = loading || searching

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #F0F9FF)',
      padding: '0 24px 60px 24px',
    }}>
      {/* Header Section */}
      <div style={{
        textAlign: 'center',
        paddingTop: '60px',
        paddingBottom: '40px',
        maxWidth: '1000px',
        margin: '0 auto',
      }}>
        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 64px)',
          fontWeight: '800',
          color: '#1e3a8a',
          marginBottom: '30px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
        }}>
          Personajes de Los Simpsons
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 22px)',
          color: '#1e40af',
          margin: '0 auto 40px',
          lineHeight: '1.7',
        }}>
          Conoce a todos tus personajes favoritos de la familia más famosa de Springfield
        </p>

        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
          <SearchBar onSearch={setSearchTerm} placeholder="Buscar personajes en todas las páginas..." />
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '80px 0' }}>
          <div style={{ animation: 'spin 1s linear infinite' }}>
            <Users size={64} color="#1e3a8a" strokeWidth={2} />
          </div>
        </div>
      )}

      {/* Grid de Personajes */}
      {!isLoading && (
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {displayCharacters.length === 0 && searchTerm ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              fontSize: '20px',
              color: '#1e40af',
            }}>
              No se encontraron personajes que coincidan con "{searchTerm}"
            </div>
          ) : (
            <>
              {searchTerm && (
                <div style={{
                  textAlign: 'center',
                  marginBottom: '30px',
                  fontSize: '18px',
                  color: '#1e40af',
                }}>
                  Se encontraron {displayCharacters.length} resultado(s)
                </div>
              )}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '30px',
                marginBottom: '50px',
                padding: '30px 0',
              }}>
                {displayCharacters.map((character) => (
                  <CharacterCard key={character.id} character={character} />
                ))}
              </div>

              {/* Pagination */}
              {!searchTerm && <Pagination page={page} setPage={setPage} />}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default Characters
