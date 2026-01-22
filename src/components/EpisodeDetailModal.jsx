import { X, Film, Calendar, Tv } from 'lucide-react'

const EpisodeDetailModal = ({ episode, isOpen, onClose }) => {
  if (!isOpen || !episode) return null

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-slideUp { animation: slideUp 0.4s ease-out; }
        .animate-slideInLeft { animation: slideInLeft 0.5s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.5s ease-out; }
      `}</style>
      <div 
        className="bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp border-2 border-purple-300"
        onClick={(e) => e.stopPropagation()}
      >
       
        {/* Main Content */}
        <div className="p-6 lg:p-40"  style={{ paddingTop: '30px', paddingBottom: '30px', paddingLeft: '30px', paddingRight: '30px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-4">
            {/* Left Column - Image */}
            <div className="flex flex-col items-center justify-start animate-slideInLeft">
              <div className="relative w-full max-w-sm">

                {/* Episode Image */}
                <div className="rounded-2xl overflow-hidden border-4 border-purple-400 shadow-2xl transform transition-transform hover:scale-105 duration-300">
                  <img
                    src={`https://cdn.thesimpsonsapi.com/500/episode/${episode.id}.webp`}
                    alt={episode.name}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Information */}
            <div className="flex flex-col gap-6 animate-slideInRight">
              {/* Name */}
              <div>
                <h1 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  {episode.name}
                </h1>
              </div>

              {/* Season */}
              {episode.season && (
                <div className="bg-gradient-to-r from-indigo-100 to-indigo-200 border-l-4 border-indigo-500 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-indigo-600 font-bold mb-1 uppercase tracking-wider">📺 Temporada</p>
                  <p className="text-base text-indigo-900 font-semibold">
                    Temporada {episode.season}
                  </p>
                </div>
              )}

              {/* Episode Number */}
              {episode.episode_number && (
                <div className="bg-gradient-to-r from-purple-100 to-purple-200 border-l-4 border-purple-500 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-purple-600 font-bold mb-1 uppercase tracking-wider">🎬 Número de Episodio</p>
                  <p className="text-base text-purple-900 font-semibold">
                    #{episode.episode_number}
                  </p>
                </div>
              )}

              {/* Air Date */}
              {episode.airdate && (
                <div className="bg-gradient-to-r from-blue-100 to-blue-200 border-l-4 border-blue-500 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-blue-600 font-bold mb-1 uppercase tracking-wider">📅 Fecha de Transmisión</p>
                  <p className="text-base text-blue-900 font-semibold">
                    {episode.airdate}
                  </p>
                </div>
              )}

              {/* Synopsis */}
              {episode.synopsis && (
                <div>
                  <p className="text-xs text-purple-700 font-bold mb-3 uppercase tracking-wider">📖 Sinopsis</p>
                  <div className="bg-gradient-to-r from-purple-100 to-indigo-100 border-2 border-purple-400 px-4 py-4 rounded-lg text-sm text-gray-800 shadow-md transform transition-all hover:shadow-lg hover:border-purple-500 duration-200">
                    {episode.synopsis}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-purple-200 rounded-full transition-all duration-200 transform hover:scale-110 hover:rotate-90"
            aria-label="Cerrar modal"
          >
            <X size={24} className="text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default EpisodeDetailModal
