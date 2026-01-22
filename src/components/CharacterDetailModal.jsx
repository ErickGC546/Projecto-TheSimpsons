import { X } from 'lucide-react'

const CharacterDetailModal = ({ character, isOpen, onClose }) => {
  if (!isOpen || !character) return null

  const isAlive = character.status?.toLowerCase() === 'alive'
  const isDeceased = character.status?.toLowerCase() === 'deceased'
  const statusText = isAlive ? 'Alive' : isDeceased ? 'Deceased' : 'Unknown'
  const statusColor = isAlive 
    ? 'bg-green-100 text-green-700' 
    : isDeceased 
    ? 'bg-red-100 text-red-700' 
    : 'bg-gray-100 text-gray-700'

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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(34, 197, 94, 0.3); }
          50% { box-shadow: 0 0 30px rgba(34, 197, 94, 0.5); }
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
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-slideInLeft { animation: slideInLeft 0.5s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.5s ease-out; }
      `}</style>
      <div 
        className="bg-gradient-to-br from-yellow-50 via-white to-amber-50 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp border-2 border-yellow-200"
        onClick={(e) => e.stopPropagation()}
      >
       
        {/* Main Content */}
        <div className="p-6 lg:p-40"  style={{ paddingTop: '30px', paddingBottom: '30px', paddingLeft: '30px', paddingRight: '30px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-4">
            {/* Left Column - Image with Badges */}
            <div className="flex flex-col items-center justify-start animate-slideInLeft">
              <div className="relative w-full max-w-sm">
                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex gap-2 z-10 flex-wrap">
                  <div className={`${statusColor} px-4 py-2 rounded-full font-semibold text-sm shadow-lg transform transition-transform hover:scale-105 w-11 h-6 flex items-center justify-center`}>
                    {statusText}
                  </div>
                  {character.age && (
                    <div className="bg-gray-100 text-gray-700 rounded-full px-5 py-3 font-semibold text-sm shadow-lg transform transition-transform hover:scale-105 w-16 h-6 flex items-center justify-center">
                      Edad: {character.age}
                    </div>
                  )}
                </div>

                {/* Character Image */}
                <div className="rounded-2xl overflow-hidden border-4 border-yellow-300 shadow-2xl transform transition-transform hover:scale-105 duration-300">
                  <img
                    src={`https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp`}
                    alt={character.name}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Information */}
            <div className="flex flex-col gap-6 animate-slideInRight">
              {/* Name */}
              <div>
                <h1 className="text-4xl font-black bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                  {character.name}
                </h1>
              </div>

              {/* Birth Date */}
              {character.birthdate && (
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-400 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-blue-600 font-bold mb-1 uppercase tracking-wider">📅 Fecha de Nacimiento</p>
                  <p className="text-base text-blue-900 font-semibold">
                    {character.birthdate}
                  </p>
                </div>
              )}

              {/* Occupation */}
              {character.occupation && (
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 border-l-4 border-purple-400 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-purple-600 font-bold mb-1 uppercase tracking-wider">💼 Ocupación</p>
                  <p className="text-base text-purple-900 font-semibold">
                    {character.occupation}
                  </p>
                </div>
              )}

              {/* Phrases */}
              {character.phrases && character.phrases.length > 0 && (
                <div>
                  <p className="text-xs text-yellow-700 font-bold mb-3 uppercase tracking-wider">💬 Frases Célebres</p>
                  <div className="space-y-3">
                    {character.phrases.map((phrase, index) => (
                      <div 
                        key={index} 
                        className="bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-yellow-400 px-4 py-3 rounded-lg text-sm text-gray-800 italic shadow-md transform transition-all hover:shadow-lg hover:scale-102 duration-200 hover:border-yellow-500"
                      >
                        <span className="text-yellow-600 font-bold mr-2">✨</span>"{phrase}"
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-yellow-200 rounded-full transition-all duration-200 transform hover:scale-110 hover:rotate-90"
          aria-label="Cerrar modal"
        >
          <X size={24} className="text-gray-700" />
        </button>
      </div>
    </div>
  )
}

export default CharacterDetailModal
