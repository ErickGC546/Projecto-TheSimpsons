import { useEffect, useState } from 'react'
import { getEpisodes } from '../services/simpsonsApi'
import Pagination from '../components/Pagination'
import EpisodeCard from '../components/EpisodeCard'
import SearchBar from '../components/SearchBar'
import EpisodeDetailModal from '../components/EpisodeDetailModal'
import { Tv } from 'lucide-react'

const Episodes = () => {
  const [episodes, setEpisodes] = useState([])
  const [allEpisodes, setAllEpisodes] = useState([])
  const [filteredEpisodes, setFilteredEpisodes] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [searching, setSearching] = useState(false)
  const [selectedEpisode, setSelectedEpisode] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Cargar datos de la página actual
  useEffect(() => {
    if (!searchTerm) {
      setLoading(true)
      getEpisodes(page).then(data => {
        setEpisodes(data.results)
        setLoading(false)
      })
    }
  }, [page, searchTerm])

  // Cargar todos los episodios cuando se busca
  useEffect(() => {
    const loadAllEpisodes = async () => {
      if (searchTerm) {
        setSearching(true)
        try {
          const promises = []
          for (let i = 1; i <= 15; i++) { // Cargar primeras 15 páginas
            promises.push(getEpisodes(i))
          }
          const results = await Promise.all(promises)
          const all = results.flatMap(result => result.results || [])
          setAllEpisodes(all)
        } catch (error) {
          console.error('Error loading episodes:', error)
        } finally {
          setSearching(false)
        }
      }
    }
    loadAllEpisodes()
  }, [searchTerm])

  // Filtrar episodios
  useEffect(() => {
    if (searchTerm && allEpisodes.length > 0) {
      const filtered = allEpisodes.filter(episode =>
        episode.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        episode.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredEpisodes(filtered)
    } else if (searchTerm) {
      setFilteredEpisodes([])
    }
  }, [searchTerm, allEpisodes])

  const displayEpisodes = searchTerm ? filteredEpisodes : episodes
  const isLoading = loading || searching

  const handleEpisodeClick = (episode) => {
    setSelectedEpisode(episode)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedEpisode(null)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #c4b5fd, #bfdbfe, #c4b5fd)',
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
          Episodios
        </h1>
        <p style={{
          fontSize: 'clamp(16px, 2.5vw, 22px)',
          color: '#1e40af',
          margin: '0 auto 40px',
          lineHeight: '1.7',
        }}>
          Explora todos los episodios memorables de la serie más legendaria del mundo
        </p>

        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>
          <SearchBar onSearch={setSearchTerm} placeholder="Buscar episodios en todas las páginas..." />
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '80px 0' }}>
          <div style={{ animation: 'spin 1s linear infinite' }}>
            <Tv size={64} color="#1e3a8a" strokeWidth={2} />
          </div>
        </div>
      )}

      {/* Grid de Episodios */}
      {!isLoading && (
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          {displayEpisodes.length === 0 && searchTerm ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              fontSize: '20px',
              color: '#1e40af',
            }}>
              No se encontraron episodios que coincidan con "{searchTerm}"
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
                  Se encontraron {displayEpisodes.length} resultado(s)
                </div>
              )}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '30px',
                marginBottom: '50px',
                padding: '30px 0',
              }}>
                {displayEpisodes.map((episode) => (
                  <EpisodeCard key={episode.id} episode={episode} onCardClick={handleEpisodeClick} />
                ))}
              </div>

              {/* Pagination */}
              {!searchTerm && <Pagination page={page} setPage={setPage} />}
            </>
          )}
        </div>
      )}

      {/* Episode Detail Modal */}
      <EpisodeDetailModal 
        episode={selectedEpisode} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default Episodes
