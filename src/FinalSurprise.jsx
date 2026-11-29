
import { motion } from 'framer-motion'
import { Heart, Sparkles, RotateCcw, Star } from 'lucide-react'
import { wishData } from './data/wishData'

function FinalSurprise({ onReplay }) {
  const confetti = Array.from({ length: 45 })

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-200 via-purple-100 to-rose-200 flex items-center justify-center px-4 py-12" style={{ perspective: '1200px' }}>

      {/* Confetti + Fireworks */}
      <div className="absolute inset-0 pointer-events-none">
        {confetti.map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -30, opacity: 0 }}
            animate={{
              y: ['0vh', '100vh'],
              x: [0, Math.sin(i) * 100, Math.cos(i) * 80],
              rotate: [0, 360],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.12 }}
            className="absolute text-xl"
            style={{ left: `${(i * 37) % 100}%`, top: '-5%' }}
          >
            {['💗', '✨', '🌸', '⭐', '💕'][i % 5]}
          </motion.div>
        ))}

        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`firework-${i}`}
            className="absolute text-4xl"
            style={{ left: `${10 + (i * 13) % 85}%`, top: `${10 + (i * 19) % 55}%` }}
            animate={{ scale: [0.3, 1.5, 0.3], opacity: [0, 1, 0], rotate: [0, 90, 180] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.7 }}
          >
            🎆
          </motion.div>
        ))}

        {/* 3D Spinning Stars */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute"
            style={{
              left: `${8 + i * 16}%`,
              top: `${20 + (i % 3) * 25}%`,
              width: 28 + i * 6, height: 28 + i * 6,
              background: `rgba(${i % 2 === 0 ? '244,114,182' : '168,85,247'},0.25)`,
              borderRadius: '4px',
              transformStyle: 'preserve-3d',
            }}
            animate={{ rotateX: [0, 360], rotateY: [0, 360], scale: [1, 1.3, 1] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'linear', delay: i * 0.8 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-3xl w-full text-center mx-auto px-2">

        {/* 3D Teddy Bears */}
        <motion.div
          initial={{ scale: 0, rotateY: -180 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ type: 'spring', stiffness: 120, duration: 1 }}
          style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
          className="text-7xl sm:text-8xl md:text-[150px] mb-5"
        >
          🧸💗🧸
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-pink-500 font-bold tracking-[2px] sm:tracking-[4px] text-xs sm:text-sm mb-4">OUR FRIENDSHIP IS FOREVER</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-pink-600 drop-shadow-sm">{wishData.title}</h1>
          <p className="text-purple-600 text-base sm:text-lg md:text-xl mt-5 font-semibold">
            {wishData.friend1} & {wishData.friend2}, one beautiful story! 💕
          </p>
        </motion.div>

        {/* 3D Final Message Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotateX: 30 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring' }}
          whileHover={{ rotateY: 4, rotateX: -3, scale: 1.02 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="mt-8 sm:mt-10 bg-white/80 backdrop-blur-xl rounded-[35px] p-6 sm:p-7 md:p-10 shadow-2xl border-2 border-white"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotateY: [0, 180, 360] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
          >
            <Heart className="mx-auto text-pink-500" size={48} fill="currentColor" />
          </motion.div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-pink-600 mt-5">Thank You, Bestie!</h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed mt-6">{wishData.finalMessage}</p>
          <div className="mt-7 text-lg sm:text-2xl font-black text-purple-600">
            {wishData.friend1} & {wishData.friend2} – Forever & Always! 💗
          </div>

          <div className="flex justify-center gap-3 mt-5 text-pink-400">
            <Star fill="currentColor" />
            <Heart fill="currentColor" />
            <Star fill="currentColor" />
          </div>
        </motion.div>

        {/* Replay Button */}
        <motion.button
          onClick={onReplay}
          whileHover={{ scale: 1.08, rotateY: 8, boxShadow: '0 20px 40px rgba(236,72,153,0.4)' }}
          whileTap={{ scale: 0.93 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="mt-8 sm:mt-10 px-7 sm:px-9 py-3 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold shadow-xl inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
        >
          <RotateCcw size={20} />
          REPLAY OUR STORY
          <Heart size={19} fill="white" />
        </motion.button>

        <p className="text-pink-500 font-semibold mt-6 sm:mt-8 text-sm sm:text-base">Made with endless love for my bestie 🧸💕</p>
        <p className="text-gray-500 text-xs sm:text-sm mt-3">© Aradhana Digital Invitation</p>
      </div>
    </div>
  )
}

export default FinalSurprise
