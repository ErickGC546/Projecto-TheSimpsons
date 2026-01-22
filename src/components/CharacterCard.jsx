
import { useState } from 'react'
import CharacterDetailModal from './CharacterDetailModal'

const CharacterCard = ({ character }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const isAlive = character.status?.toLowerCase() === 'alive'
  const isDeceased = character.status?.toLowerCase() === 'deceased'
  const statusText = isAlive ? 'Alive' : isDeceased ? 'Deceased' : 'Unknown'
  const statusColor = isAlive ? 'text-green-500' : isDeceased ? 'text-red-500' : 'text-gray-400'

  return (
      <div className="group h-full">
        {/* Main Card - Clean centered design */}
        <div 
          onClick={() => setIsModalOpen(true)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative h-full flex flex-col items-center justify-start rounded-2xl bg-white shadow-md transition-all duration-300 overflow-hidden px-12 border-3 cursor-pointer ${
            isHovered ? 'card-highlight-hover bg-yellow-50 border-yellow-300' : 'border-transparent'
          }`}
        style={{ paddingTop: '40px', paddingBottom: '45px', paddingLeft: '25px', paddingRight: '25px' }}>
        
        {/* Image Section */}
        <div className="relative mb-8 flex-shrink-0">
          <div className="h-50 w-50 overflow-hidden border-3 border-gray-100 shadow-lg rounded-2xl">
            <img
              src={`https://cdn.thesimpsonsapi.com/500/character/${character.id}.webp`}
              alt={character.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Character Info - Centered */}
        <div className="flex flex-col items-center justify-center text-center gap-4 h-50">
          {/* Name */}
          <h3 className="text-[1.3rem] font-bold text-gray-900 line-clamp-2 ">
            {character.name}
          </h3>

          {/* Occupation */}
          {character.occupation && (
            <p className="text-sm text-gray-600 font-medium">
              {character.occupation}
            </p>
          )}

          {/* Info chips - Age and Status */}
          <div className=" flex gap-3 justify-center flex-wrap">
            {character.age && (
              <div className="bg-gray-100 rounded-full px-5 py-3 text-sm font-semibold text-gray-700 flex items-center gap-2 w-20 h-8 justify-center">
                Edad: {character.age}
              </div>
            )}
            <div className={`rounded-full text-sm font-semibold flex items-center justify-center ${
              isAlive ? 'bg-green-100 text-green-700 w-20 h-7' : 
              isDeceased ? 'bg-red-100 text-red-700 w-25 h-7' : 
              'bg-gray-100 text-gray-700 w-25 h-7'
            }`}>
            {statusText}
            </div>
          </div>
          {/* Occupation */}
          {character.phrases && (
            <p className="text-sm text-gray-600 font-medium">
              {character.phrases[1]}
            </p>
          )}
        </div>
      </div>
      {/* Character Detail Modal */}
      <CharacterDetailModal 
        character={character} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  )
}
export default CharacterCard
