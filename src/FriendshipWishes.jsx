import { wishData } from './data/wishData'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Sparkles, Gift, ArrowRight } from 'lucide-react'

const wishes = [
  "You're my favorite notification! 💗",
  "Life is better with you beside me! 🧸",
  "You're not just my friend, you're my family! 💕",
  "Thank you for making my world brighter! 🌸",
  "Best friends today, tomorrow and forever! ✨",
  "Our friendship is my favorite story! 💌"
]

function FriendshipWishes({ onNext }) {
  const [message, setMessage] = useState(
    "You're my favorite notification! 💗"
  )
  const [showSurprise, setShowSurprise] = useState(false)

  // Change this date to your special friendship date
  const specialDate = new Date(wishData.specialDate)

  const calculateTime = () => {
    const difference = specialDate.getTime() - Date.now()

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    }
  }

  const [time, setTime] = useState(calculateTime)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const randomWish = () => {
    const available = wishes.filter((wish) => wish !== message)
    const next = available[Math.floor(Math.random() * available.length)]
    setMessage(next)
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-50 to-rose-100 px-4 py-12" style={{ perspective: '1000px' }}>

      {/* Floating Hearts */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -40, 0],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 4 + i % 3,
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

      <div className="relative z-10 max-w-4xl mx-auto text-center w-full px-2">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Sparkles className="mx-auto text-pink-500 mb-4" size={40} />

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-pink-600">
            Forever & Always 💗
          </h1>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-4">
            Every second with you is a beautiful memory!
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          whileHover={{ rotateY: 3, rotateX: -2, scale: 1.01 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="mt-10 sm:mt-12 bg-white/70 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-xl border border-white"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-pink-600 mb-2">
            Counting Down to Our Special Day 🎀
          </h2>

          <p className="text-gray-500 mb-8">
  {new Date(wishData.specialDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })}
</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">

            {Object.entries(time).map(([unit, value]) => (
              <motion.div
                key={unit}
                whileHover={{ scale: 1.08, rotateY: 8, rotateX: -5 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-3 sm:p-5 shadow-md"
              >
                <motion.p
                  key={value}
                  initial={{ scale: 1.3 }}
                  animate={{ scale: 1 }}
                  className="text-3xl sm:text-4xl md:text-5xl font-black text-pink-600"
                >
                  {String(value).padStart(2, '0')}
                </motion.p>

                <p className="text-gray-500 uppercase text-xs font-bold mt-2">
                  {unit}
                </p>
              </motion.div>
            ))}

          </div>

        </motion.div>

        {/* Random Wishes */}
        <motion.div
          whileHover={{ rotateY: 3, rotateX: -2, scale: 1.01 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="mt-8 sm:mt-10 bg-white rounded-3xl p-6 sm:p-8 shadow-xl"
        >
          <div className="text-5xl sm:text-6xl mb-5">💌</div>
          <h2 className="text-xl sm:text-2xl font-black text-pink-600 mb-5">
            A Little Wish For You
          </h2>

          <AnimatePresence mode="wait">
            <motion.p
              key={message}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="text-purple-600 text-base sm:text-xl font-bold min-h-14"
            >
              {message}
            </motion.p>
          </AnimatePresence>

          <button
            onClick={randomWish}
            className="mt-7 px-6 sm:px-7 py-3 rounded-full bg-pink-500 text-white font-bold shadow-lg hover:scale-105 transition text-sm sm:text-base"
          >
            NEXT SWEET MESSAGE 💗
          </button>

        </motion.div>

        {/* Surprise */}
        <div className="mt-8 sm:mt-10">

          <motion.button
            onClick={() => setShowSurprise(!showSurprise)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-7 sm:px-9 py-3 sm:py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-xl inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
          >
            <Gift size={22} />
            OPEN SECRET SURPRISE
          </motion.button>

          <AnimatePresence>
            {showSurprise && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="mt-7 bg-white rounded-3xl p-8 shadow-xl"
              >
                <div className="text-6xl mb-4">🧸💗</div>

                <h3 className="text-2xl sm:text-3xl font-black text-pink-600">
                  YOU ARE MY FOREVER BESTIE!
                </h3>
                <p className="text-gray-600 mt-4 leading-relaxed text-sm sm:text-base">
                  {wishData.secretMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        <button
          onClick={onNext}
          className="mt-10 sm:mt-12 px-7 sm:px-9 py-3 sm:py-4 rounded-full bg-white text-pink-600 font-bold shadow-xl hover:scale-105 transition inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
        >
          FINAL SURPRISE
          <ArrowRight size={20} />
        </button>

      </div>
    </div>
  )
}

export default FriendshipWishes
