import { wishData } from './data/wishData'
import { motion } from 'framer-motion'
import { Heart, Camera, Sparkles } from 'lucide-react'


function MemoryGallery({ onNext }) {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-4 py-12" style={{ perspective: '1000px' }}>

      {/* Background Decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute top-10 right-10 text-pink-300"
      >
        <Sparkles size={45} />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Camera className="mx-auto text-pink-500 mb-4" size={40} />

          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-pink-600">
            Our Sweet Memories
          </h1>
          <p className="text-gray-600 mt-3 text-sm sm:text-base md:text-lg">
            Every picture tells a beautiful story of us! 💗
          </p>
        </motion.div>

        {/* Photo Gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-10 sm:mt-14">

          {wishData.photos.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, rotate: 0 }}
              animate={{
  opacity: 1,
  y: 0,
  rotate: [-5, 4, -3, 5][index % 4]
}}
              transition={{
                duration: 0.8,
                delay: index * 0.2
              }}
              whileHover={{
                scale: 1.1,
                rotate: 0,
                y: -12,
                rotateY: 8,
                rotateX: -5,
                zIndex: 10
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="bg-white p-2 sm:p-3 pb-5 sm:pb-7 rounded-sm shadow-xl cursor-pointer"
            >

              <div className="aspect-[4/5] overflow-hidden bg-pink-100">
                <img
                  src={memory.image}
                  alt={memory.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-gray-700 font-semibold text-xs sm:text-sm mt-3 sm:mt-5 text-center">
                {memory.caption}
              </p>

              <Heart
                size={18}
                fill="#f472b6"
                className="text-pink-400 mx-auto mt-3"
              />

            </motion.div>
          ))}

        </div>

        {/* Footer */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-10 sm:mt-16 text-pink-500 text-base sm:text-xl font-bold px-4"
        >
          Best Memories + Best Friend = Forever! 🧸
        </motion.div>

        <button
          onClick={onNext}
          className="mt-8 px-7 sm:px-9 py-3 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-xl hover:scale-105 transition inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
        >
          NEXT SURPRISE 💗
        </button>

      </div>
    </div>
  )
}

export default MemoryGallery
