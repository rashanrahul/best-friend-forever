import { wishData } from './data/wishData'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'

function FriendshipLetter({ onNext }) {
  const [opened, setOpened] = useState(false)

  return (
    <div className="min-h-screen w-full overflow-hidden relative bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex items-center justify-center px-4 py-10" style={{ perspective: '1000px' }}>

      {/* Background Hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -35, 0],
              rotate: [0, 15, -15, 0],
              opacity: [0.3, 0.8, 0.3]
            }}
            transition={{
              duration: 4 + i % 3,
              repeat: Infinity,
              delay: i * 0.3
            }}
            className="absolute text-pink-300"
            style={{
              left: `${(i * 19) % 100}%`,
              top: `${(i * 23) % 100}%`
            }}
          >
            💗
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center w-full max-w-xl mx-auto px-2">

        <AnimatePresence mode="wait">

          {!opened ? (

            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.2 }}
            >

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-pink-600 mb-4">
                A Letter For My Bestie 💌
              </h1>
              <p className="text-gray-600 mb-10 text-sm sm:text-base">
                I have something special to tell you...
              </p>

              <motion.button
                onClick={() => setOpened(true)}
                whileHover={{ scale: 1.08, rotateY: 15, rotateX: -8 }}
                whileTap={{ scale: 0.95 }}
                animate={{ y: [0, -12, 0], rotateY: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ display: 'block', transformStyle: 'preserve-3d' }}
                className="text-[100px] sm:text-[130px] md:text-[170px] mx-auto drop-shadow-xl"
                aria-label="Open friendship letter"
              >
                💌
              </motion.button>

              <p className="text-pink-500 font-bold mt-6 animate-pulse text-sm sm:text-base">
                TAP TO OPEN YOUR LETTER ✨
              </p>

            </motion.div>

          ) : (

            <motion.div
              key="letter"
              initial={{ opacity: 0, scale: 0.7, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >

              <motion.div
                animate={{ rotate: [0, -2, 2, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                whileHover={{ rotateY: 4, rotateX: -3, scale: 1.01 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="bg-[#fffaf0] rounded-3xl p-5 sm:p-7 md:p-10 shadow-2xl border-4 border-pink-200 relative text-left"
              >

                <div className="text-center mb-6">
                  <Sparkles className="text-pink-400 mx-auto mb-3" size={30} />

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-pink-600">
                    Dear {wishData.friend1},
                  </h2>
                </div>

                <div className="text-gray-700 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-left space-y-4">

  {wishData.letterMessages.map((message, index) => (
    <p
      key={index}
      className={
        index === 3
          ? "font-bold text-pink-600 text-center"
          : ""
      }
    >
      {message}
    </p>
  ))}

</div>

                <div className="text-center mt-8">
                  <Heart
                    className="inline text-pink-500"
                    size={32}
                    fill="currentColor"
                  />

                  <p className="font-bold text-pink-600 text-lg sm:text-xl mt-2">
  Forever Best Friends! 🧸
</p>
                </div>

              </motion.div>

              <motion.button
                onClick={onNext}
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 px-7 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-xl inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
              >
                NEXT SURPRISE
                <ArrowRight size={20} />
              </motion.button>

            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </div>
  )
}

export default FriendshipLetter
