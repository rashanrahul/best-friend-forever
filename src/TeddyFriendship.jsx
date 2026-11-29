
import { wishData } from './data/wishData'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'

function TeddyFriendship({ onNext }) {
  const [showMessage, setShowMessage] = useState(false)

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex items-center justify-center px-4 py-10" style={{ perspective: '1000px' }}>

      {/* Background Decorations */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 20, -20, 0],
            opacity: [0.3, 0.9, 0.3]
          }}
          transition={{
            duration: 4 + i % 4,
            repeat: Infinity,
            delay: i * 0.3
          }}
          className="absolute text-pink-300 text-2xl pointer-events-none"
          style={{
            left: `${(i * 17) % 100}%`,
            top: `${(i * 23) % 100}%`
          }}
        >
          {i % 2 === 0 ? '💗' : '✨'}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-4xl w-full text-center mx-auto px-2">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-pink-500 font-bold tracking-[2px] sm:tracking-[4px] text-xs sm:text-sm mb-4">
            TWO HEARTS, ONE BEAUTIFUL FRIENDSHIP
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-pink-600">
            Teddy Besties! 🧸
          </h1>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-4">
            Different personalities, one unbreakable friendship!
          </p>
        </motion.div>

        {/* Teddy Bears */}
        <div className="flex justify-center items-center gap-2 sm:gap-6 md:gap-12 mt-10 sm:mt-12">

          <motion.div
            animate={{ y: [0, -18, 0], rotate: [-5, 5, -5], rotateY: [0, 15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            className="text-6xl sm:text-8xl md:text-[130px] drop-shadow-xl"
          >
            🧸
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.3, 1], rotateY: [0, 180, 360] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            className="text-4xl sm:text-5xl md:text-7xl"
          >
            💗
          </motion.div>

          <motion.div
            animate={{ y: [0, -18, 0], rotate: [5, -5, 5], rotateY: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            className="text-6xl sm:text-8xl md:text-[130px] drop-shadow-xl"
          >
            🧸
          </motion.div>

        </div>

        <div className="flex justify-around max-w-xs sm:max-w-md mx-auto mt-2 px-4">
          <span className="font-bold text-pink-600 text-sm sm:text-base">{wishData.friend1}</span>
          <span className="font-bold text-purple-600 text-sm sm:text-base">{wishData.friend2}</span>
        </div>

        {/* Friendship Message */}
        <motion.div
          whileHover={{ rotateY: 3, rotateX: -2, scale: 1.01 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="mt-10 sm:mt-12 bg-white/70 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-xl border border-white text-center"
        >

          <h2 className="text-xl sm:text-2xl font-bold text-pink-600 mb-4">
            Our Friendship Promise 💕
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
            {wishData.finalMessage}
          </p>

          <AnimatePresence>
            {showMessage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="mt-6 bg-pink-100 rounded-2xl p-5"
              >
                <p className="text-pink-600 text-xl font-black">
  {wishData.secretMessage}
</p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            onClick={() => setShowMessage(!showMessage)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="mt-7 px-7 sm:px-8 py-3 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg inline-flex items-center gap-2 text-sm sm:text-base"
          >
            <Heart size={20} fill="white" />
            {showMessage ? 'HIDE MY MESSAGE' : 'CLICK FOR A PROMISE'}
          </motion.button>

        </motion.div>

        <motion.button
          onClick={onNext}
          whileHover={{ scale: 1.06, rotateY: 5 }}
          whileTap={{ scale: 0.94 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="mt-7 sm:mt-9 px-7 sm:px-9 py-3 sm:py-4 rounded-full bg-white text-pink-600 font-bold shadow-xl inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
        >
          NEXT SURPRISE
          <ArrowRight size={20} />
        </motion.button>

      </div>
    </div>
  )
}

export default TeddyFriendship
