import { X, MapPin, Building2 } from 'lucide-react'

const LocationDetailModal = ({ location, isOpen, onClose }) => {
  if (!isOpen || !location) return null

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
        className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp border-2 border-emerald-300"
        onClick={(e) => e.stopPropagation()}
      >
        

        {/* Main Content */}
        <div className="p-6 lg:p-40"  style={{ paddingTop: '30px', paddingBottom: '30px', paddingLeft: '30px', paddingRight: '30px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-4">
            {/* Left Column - Image */}
            <div className="flex flex-col items-center justify-start animate-slideInLeft">
              <div className="relative w-full max-w-sm">
               

                {/* Location Image */}
                <div className="rounded-2xl overflow-hidden border-4 border-emerald-400 shadow-2xl transform transition-transform hover:scale-105 duration-300">
                  <img
                    src={`https://cdn.thesimpsonsapi.com/500/location/${location.id}.webp`}
                    alt={location.name}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Information */}
            <div className="flex flex-col gap-6 animate-slideInRight">
              {/* Name */}
              <div>
                <h1 className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  {location.name}
                </h1>
              </div>

              {/* Town */}
              {location.town && (
                <div className="bg-gradient-to-r from-teal-100 to-teal-200 border-l-4 border-teal-500 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-teal-600 font-bold mb-1 uppercase tracking-wider">🏘️ Pueblo</p>
                  <p className="text-base text-teal-900 font-semibold">
                    {location.town}
                  </p>
                </div>
              )}

              {/* Use */}
              {location.use && (
                <div className="bg-gradient-to-r from-emerald-100 to-emerald-200 border-l-4 border-emerald-500 px-4 py-3 rounded-lg transform transition-all hover:shadow-lg hover:scale-102 duration-200">
                  <p className="text-xs text-emerald-600 font-bold mb-1 uppercase tracking-wider">🏢 Uso</p>
                  <p className="text-base text-emerald-900 font-semibold">
                    {location.use}
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-emerald-200 rounded-full transition-all duration-200 transform hover:scale-110 hover:rotate-90"
            aria-label="Cerrar modal"
          >
            <X size={24} className="text-gray-700" />
          </button>
        </div>
      </div>
    </div>
  )
}
export default LocationDetailModal
