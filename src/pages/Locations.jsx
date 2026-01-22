import { useEffect, useState } from 'react'
import { getLocations } from '../services/simpsonsApi'
import Pagination from '../components/Pagination'
import LocationCard from '../components/LocationCard'
import SearchBar from '../components/SearchBar'
import LocationDetailModal from '../components/LocationDetailModal'
import { MapPin } from 'lucide-react'

const Locations = () => {
  const [locations, setLocations] = useState([])
  const [allLocations, setAllLocations] = useState([])
  const [filteredLocations, setFilteredLocations] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searching, setSearching] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Cargar datos de la página actual
  useEffect(() => {
    if (!searchTerm) {
      setLoading(true)
      getLocations(page).then(data => {
        setLocations(data.results)
        setLoading(false)
      })
    }
  }, [page, searchTerm])

  // Cargar todas las ubicaciones cuando se busca
  useEffect(() => {
    const loadAllLocations = async () => {
      if (searchTerm) {
        setSearching(true)
        try {
          const promises = []
          for (let i = 1; i <= 10; i++) { 
            promises.push(getLocations(i))
          }
          const results = await Promise.all(promises)
          const all = results.flatMap(result => result.results || [])
          setAllLocations(all)
        } catch (error) {
          console.error('Error loading locations:', error)
        } finally {
          setSearching(false)
        }
      }
    }
    loadAllLocations()
  }, [searchTerm])

  // Filtrar ubicaciones
  useEffect(() => {
    if (searchTerm && allLocations.length > 0) {
      const filtered = allLocations.filter(location =>
        location.name?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredLocations(filtered)
    } else if (searchTerm) {
      setFilteredLocations([])
    }
  }, [searchTerm, allLocations])

  const displayLocations = searchTerm ? filteredLocations : locations
  const isLoading = loading || searching

  const handleLocationClick = (location) => {
    setSelectedLocation(location)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedLocation(null)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #86efadc5, #d1fae5, #86efac)',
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
          Ubicaciones
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 22px)',
          color: '#1e40af',
          margin: '0 auto 40px',
          lineHeight: '1.7',
        }}>
          Descubre los lugares más icónicos de Springfield donde ocurren las aventuras
        </p>

        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
          <SearchBar onSearch={setSearchTerm} placeholder="Buscar ubicaciones en todas las páginas..." />
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '80px 0' }}>
          <div style={{ animation: 'spin 1s linear infinite' }}>
            <MapPin size={64} color="#1e3a8a" strokeWidth={2} />
          </div>
        </div>
      )}

      {/* Grid de Ubicaciones */}
      {!isLoading && (
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {displayLocations.length === 0 && searchTerm ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              fontSize: '20px',
              color: '#1e40af',
            }}>
              No se encontraron ubicaciones que coincidan con "{searchTerm}"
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
                  Se encontraron {displayLocations.length} resultado(s)
                </div>
              )}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '30px',
                marginBottom: '50px',
                padding: '30px 0',
              }}>
                {displayLocations.map((location) => (
                  <LocationCard key={location.id} location={location} onCardClick={handleLocationClick} />
                ))}
              </div>

              {/* Pagination */}
              {!searchTerm && <Pagination page={page} setPage={setPage} />}
            </>
          )}
        </div>
      )}

      {/* Location Detail Modal */}
      <LocationDetailModal 
        location={selectedLocation} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default Locations
