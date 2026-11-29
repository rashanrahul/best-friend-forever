
import { useState } from 'react'
import { wishData } from './data/wishData'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, Gift, ArrowRight } from 'lucide-react'

function GiftBox({ onNext }) {
  const [opened, setOpened] = useState(false)
  const [flipped, setFlipped] = useState(false)

  const hearts = Array.from({ length: 18 })

  const handleOpen = () => {
    setFlipped(true)
    setTimeout(() => setOpened(true), 600)
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-50 to-rose-100 flex items-center justify-center px-4 py-10" style={{ perspective: '1200px' }}>

      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-16 left-10 text-pink-300"
        >
          <Sparkles size={40} />
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-20 right-10 text-purple-300"
        >
          <Heart size={35} fill="currentColor" />
        </motion.div>

        {/* 3D Floating Cubes */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-xl"
            style={{
              width: 40 + i * 15, height: 40 + i * 15,
              left: `${15 + i * 22}%`, top: `${10 + i * 18}%`,
              background: `rgba(244,114,182,${0.08 + i * 0.03})`,
              border: '1.5px solid rgba(244,114,182,0.2)',
              transformStyle: 'preserve-3d',
            }}
            animate={{ rotateX: [0, 360], rotateY: [0, 360], y: [0, -20, 0] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 1.2 }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center w-full max-w-lg mx-auto px-2">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-pink-600 mb-4">
                {wishData.title}
              </h1>
              <p className="text-gray-600 mb-8 text-sm sm:text-base">Something sweet is waiting inside... 💗</p>

              {/* 3D Flip Gift Box */}
              <div style={{ perspective: '800px' }} className="mx-auto w-fit">
                <motion.button
                  onClick={handleOpen}
                  animate={flipped
                    ? { rotateY: 180, scale: 1.2 }
                    : { y: [0, -10, 0], rotate: [-2, 2, -2] }
                  }
                  transition={flipped
                    ? { duration: 0.6, ease: 'easeInOut' }
                    : { duration: 2, repeat: Infinity }
                  }
                  whileHover={!flipped ? { scale: 1.12, rotateY: 15, rotateX: -8 } : {}}
                  style={{ transformStyle: 'preserve-3d', display: 'block' }}
                  className="relative text-8xl sm:text-9xl md:text-[150px] drop-shadow-2xl cursor-pointer"
                  aria-label="Open your surprise gift"
                >
                  🎁
                </motion.button>
              </div>

              <p className="text-pink-500 font-bold mt-6 animate-pulse text-sm sm:text-base">✨ TAP THE GIFT TO OPEN ✨</p>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Flying Hearts */}
              <div className="absolute inset-0 pointer-events-none">
                {hearts.map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 100, x: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], y: -250 - (i % 5) * 35, x: (i - 9) * 28, scale: [0, 1.5, 0.5] }}
                    transition={{ duration: 2.5, delay: i * 0.06 }}
                    className="absolute bottom-20 left-1/2 text-pink-500"
                  >
                    {i % 2 === 0 ? '💗' : '✨'}
                  </motion.div>
                ))}
              </div>

              <motion.div
                animate={{ y: [0, -12, 0], rotateY: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl sm:text-8xl mb-6"
                style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
              >
                🧸💝
              </motion.div>

              <p className="text-pink-500 tracking-widest font-bold text-xs sm:text-sm mb-4">A LITTLE MESSAGE FROM MY HEART</p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-pink-600 mb-6">You Are Special!</h1>

              <motion.div
                className="bg-white/80 backdrop-blur-md rounded-3xl p-7 shadow-xl border border-pink-100"
                whileHover={{ rotateY: 3, rotateX: -2, scale: 1.02 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">{wishData.friendshipMessage}</p>
              </motion.div>

              <motion.button
                onClick={onNext}
                whileHover={{ scale: 1.06, rotateY: 5 }}
                whileTap={{ scale: 0.95 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="mt-8 px-7 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-xl inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
              >
                MORE SURPRISES
                <ArrowRight size={20} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default GiftBox
