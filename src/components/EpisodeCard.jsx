import { useState } from 'react'
import { Tv, Play, Star } from 'lucide-react'

const EpisodeCard = ({ episode, onCardClick }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isClicked, setIsClicked] = useState(false)

  const handleClick = (ep) => {
    setIsClicked(true)
    onCardClick(ep)
    setTimeout(() => setIsClicked(false), 1000)
  }

  return (
    <><style>{`
      @keyframes cardSlideIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes glowPulse {
        0%, 100% {
          box-shadow: 0 0 20px rgba(168, 85, 247, 0.3);
        }
        50% {
          box-shadow: 0 0 40px rgba(168, 85, 247, 0.6);
        }
      }

      @keyframes imageTilt {
        0% {
          transform: perspective(1000px) rotateX(0deg) rotateY(0deg);
        }
        100% {
          transform: perspective(1000px) rotateX(5deg) rotateY(-5deg);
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

      @keyframes floatingBadge {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-5px);
        }
      }

      @keyframes hoverGlow {
        0%, 100% {
          box-shadow: 0 0 20px rgba(34, 61, 238, 0.6), 0 0 40px rgba(249, 115, 22, 0.4), inset 0 0 20px rgba(34, 211, 238, 0.1);
        }
        50% {
          box-shadow: 0 0 40px rgba(34, 61, 238, 0.6), 0 0 80px rgba(249, 115, 22, 0.6), inset 0 0 30px rgba(34, 211, 238, 0.2);
        }
      }

      @keyframes clickHighlight {
        0% {
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.8), 0 0 60px rgba(236, 72, 153, 0.6), inset 0 0 30px rgba(168, 85, 247, 0.2);
          transform: scale(1);
        }
        50% {
          box-shadow: 0 0 50px rgba(168, 85, 247, 1), 0 0 80px rgba(236, 72, 153, 0.8), inset 0 0 40px rgba(168, 85, 247, 0.3);
          transform: scale(0.98);
        }
        100% {
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.8), 0 0 60px rgba(236, 72, 153, 0.6), inset 0 0 30px rgba(168, 85, 247, 0.2);
          transform: scale(1);
        }
      }

      @keyframes rippleClick {
        0% {
          box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.7);
        }
        100% {
          box-shadow: 0 0 0 30px rgba(168, 85, 247, 0);
        }
      }

      .episode-card.clicked {
        animation: clickHighlight 0.6s ease-out forwards;
      }

      .episode-card.clicked::before {
        content: '';
        position: absolute;
        inset: 0;
        animation: rippleClick 0.6s ease-out;
        pointer-events: none;
      }

      .episode-card:hover {
        animation: hoverGlow 2s ease-in-out infinite;
      }

      .episode-image {
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .episode-card:hover .episode-image {
        animation: imageTilt 0.6s ease-in-out forwards;
      }

      .episode-badge {
        animation: floatingBadge 2s ease-in-out infinite;
      }

      .shimmer-effect {
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        background-size: 1000px 100%;
        animation: shimmer 2s infinite;
      }

      .overlay-gradient {
        transition: all 0.4s ease-out;
      }

      .episode-card:hover .overlay-gradient {
        background: linear-gradient(135deg, rgba(168, 85, 247, 0.4) 0%, rgba(59, 130, 246, 0.2) 100%);
      }
    `}</style><div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => handleClick(episode)}
        className={`episode-card h-full flex flex-col cursor-pointer relative transition-all duration-300 rounded-xl overflow-hidden ${isClicked ? 'clicked' : ''}`}
      >
        {/* Main Card Container */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden flex flex-col shadow-2xl transition-shadow duration-500 border-3 border-slate-700 h-full hover:border-purple-500">

          {/* Image Container */}
          <div className="relative overflow-hidden h-48 sm:h-56 bg-slate-800">
            <img
              src={`https://cdn.thesimpsonsapi.com/500/episode/${episode.id}.webp`}
              alt={episode.name}
              className="episode-image w-full h-full object-cover" />
          </div>

          {/* Content Section */}
          <div className="flex flex-col justify-center text-center gap-3 h-25 bg-gradient-to-b from-slate-800 to-slate-900">
            {/* Title */}
            <h3 className="font-bold text-center text-white text-sm line-clamp-2">
              {episode.name}
            </h3>

            {/* Divider con efecto */}
            <div className="h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>

            {/* Episode Info */}
            <div className="flex justify-center items-center gap-2 text-xs text-slate-400">
              <Tv size={14} className="text-purple-400" />
              <span className="font-medium">Episodio:{episode.episode_number} </span>
            </div>
          </div>
        </div>
      </div></>
  )
}

export default EpisodeCard