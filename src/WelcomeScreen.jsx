import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Heart, Gift, Sparkles, Star } from 'lucide-react'
import { wishData } from './data/wishData'

/* ── particles config ── */
const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  emoji: ['💗', '✨', '🌸', '⭐', '💕', '🌟'][i % 6],
  left: `${(i * 13 + 3) % 100}%`,
  size: 16 + (i % 5) * 7,
  dur: 6 + (i % 6),
  delay: i * 0.35,
}))

const VH = typeof window !== 'undefined' ? window.innerHeight : 800

/* ── aurora blobs ── */
const BLOBS = [
  { w: 520, h: 420, x: '-10%', y: '-5%',  c: 'rgba(236,72,153,0.22)',  dur: 9  },
  { w: 400, h: 400, x: '60%',  y: '5%',   c: 'rgba(168,85,247,0.18)', dur: 11 },
  { w: 460, h: 380, x: '30%',  y: '55%',  c: 'rgba(251,113,133,0.16)', dur: 8  },
  { w: 300, h: 300, x: '-5%',  y: '60%',  c: 'rgba(192,132,252,0.20)', dur: 13 },
  { w: 250, h: 250, x: '75%',  y: '65%',  c: 'rgba(244,114,182,0.15)', dur: 10 },
]

/* ── title letters stagger ── */
const titleLetters = wishData.title.split('')

/* ── orbiting ring dots ── */
const RING_DOTS = Array.from({ length: 12 }, (_, i) => ({
  angle: (i / 12) * 360,
  emoji: i % 3 === 0 ? '💗' : i % 3 === 1 ? '✨' : '🌸',
}))

export default function WelcomeScreen({ onStart }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center px-4 py-10"
      style={{
        background: 'linear-gradient(135deg, #1a0533 0%, #3b0764 30%, #6b21a8 60%, #be185d 100%)',
        perspective: '1200px',
      }}
    >
      {/* ── Aurora blobs ── */}
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: b.w, height: b.h,
            left: b.x, top: b.y,
            background: `radial-gradient(ellipse at 40% 40%, ${b.c}, transparent 70%)`,
            filter: 'blur(55px)',
          }}
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, -25, 0] }}
          transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 1.2 }}
        />
      ))}

      {/* ── Starfield ── */}
      {Array.from({ length: 55 }).map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            left: `${(i * 19) % 100}%`,
            top: `${(i * 23) % 100}%`,
            background: 'white',
          }}
          animate={{ opacity: [0.1, 0.9, 0.1], scale: [1, 1.6, 1] }}
          transition={{ duration: 2 + (i % 4), repeat: Infinity, delay: i * 0.12 }}
        />
      ))}

      {/* ── Floating emoji particles ── */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute pointer-events-none select-none"
          style={{ left: p.left, fontSize: p.size, bottom: '-8%' }}
          animate={{ y: [0, -(VH * 1.15)], opacity: [0, 1, 1, 0], rotate: [0, 20, -20, 0] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        >
          {p.emoji}
        </motion.div>
      ))}

      {/* ── Orbiting ring ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: 420, height: 420,
          top: '50%', left: '50%',
          marginLeft: -210, marginTop: -210,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* outer dashed ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ border: '1.5px dashed rgba(244,114,182,0.3)', transformStyle: 'preserve-3d' }}
          animate={{ rotateX: 65, rotateZ: [0, 360] }}
          transition={{ rotateZ: { duration: 22, repeat: Infinity, ease: 'linear' }, rotateX: { duration: 0 } }}
        />
        {/* inner dashed ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            inset: 40,
            border: '1.5px dashed rgba(192,132,252,0.3)',
            transformStyle: 'preserve-3d',
          }}
          animate={{ rotateX: 65, rotateZ: [360, 0] }}
          transition={{ rotateZ: { duration: 16, repeat: Infinity, ease: 'linear' }, rotateX: { duration: 0 } }}
        />
        {/* orbiting dots */}
        {RING_DOTS.map((dot, i) => (
          <motion.div
            key={i}
            className="absolute text-base"
            style={{
              top: '50%', left: '50%',
              marginTop: -12, marginLeft: -12,
              transformOrigin: '12px 12px',
            }}
            animate={{ rotate: [dot.angle, dot.angle + 360] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear', delay: i * 0.1 }}
          >
            <span style={{ display: 'block', transform: `translateX(195px)` }}>{dot.emoji}</span>
          </motion.div>
        ))}
      </div>

      {/* ── Main card ── */}
      <AnimatePresence>
        {ready && (
          <motion.div
            className="relative z-10 text-center w-full max-w-lg mx-auto"
            initial={{ opacity: 0, y: 60, rotateX: 20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.1, type: 'spring', stiffness: 70 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Glowing card bg */}
            <motion.div
              className="absolute inset-0 rounded-[40px] pointer-events-none"
              style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(24px)',
                border: '1.5px solid rgba(255,255,255,0.18)',
                boxShadow: '0 0 80px rgba(236,72,153,0.25), 0 0 160px rgba(168,85,247,0.15)',
              }}
            />

            <div className="relative px-5 sm:px-8 py-10 sm:py-12">

              {/* ── Badge ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6"
                style={{
                  background: 'linear-gradient(90deg, rgba(236,72,153,0.35), rgba(168,85,247,0.35))',
                  border: '1px solid rgba(255,255,255,0.25)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <motion.span
                  animate={{ rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={14} className="text-pink-300" />
                </motion.span>
                <span className="text-pink-200 text-xs font-bold tracking-[2px] sm:tracking-[3px]">A LITTLE SURPRISE FOR YOU</span>
                <motion.span
                  animate={{ rotate: [0, -20, 20, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <Sparkles size={14} className="text-purple-300" />
                </motion.span>
              </motion.div>

              {/* ── 3D Glowing Teddy ── */}
              <div className="relative inline-block mb-6">
                {/* glow ring behind teddy */}
                <motion.div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(236,72,153,0.5) 0%, transparent 70%)',
                    filter: 'blur(22px)',
                    transform: 'scale(1.4)',
                  }}
                  animate={{ scale: [1.3, 1.7, 1.3], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
                <motion.div
                  animate={{
                    y: [0, -18, 0],
                    rotate: [-4, 4, -4],
                    rotateY: [0, 20, 0],
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ display: 'inline-block', transformStyle: 'preserve-3d', fontSize: 'clamp(72px, 22vw, 110px)' }}
                >
                  🧸
                </motion.div>
                {/* sparkle bursts around teddy */}
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-sm pointer-events-none"
                    style={{
                      top: '50%', left: '50%',
                      transform: `rotate(${deg}deg) translateX(62px) translateY(-50%)`,
                    }}
                    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.33 }}
                  >
                    ✨
                  </motion.div>
                ))}
              </div>

              {/* ── Animated title letters ── */}
              <div className="mb-3 flex flex-wrap justify-center gap-x-[1px] leading-tight">
                {titleLetters.map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 30, rotateX: -90 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.6 + i * 0.055, type: 'spring', stiffness: 120 }}
                    style={{
                      display: 'inline-block',
                      transformStyle: 'preserve-3d',
                      fontSize: letter === ' ' ? '0.5rem' : 'clamp(1.6rem, 6vw, 3.5rem)',
                      fontWeight: 900,
                      background: 'linear-gradient(135deg, #fce7f3, #f9a8d4, #e879f9, #c084fc)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      lineHeight: 1.1,
                      textShadow: 'none',
                      filter: 'drop-shadow(0 2px 8px rgba(236,72,153,0.5))',
                    }}
                  >
                    {letter === ' ' ? '\u00A0' : letter}
                  </motion.span>
                ))}
              </div>

              {/* ── Subtitle ── */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="text-pink-200 text-sm sm:text-base md:text-lg leading-relaxed mt-2 mb-2 px-2"
              >
                {wishData.subtitle}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="text-purple-200 text-xs sm:text-sm md:text-base leading-relaxed px-2"
              >
                {wishData.welcomeMessage}
              </motion.p>

              {/* ── Divider ── */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                className="my-7 mx-auto"
                style={{
                  height: 1.5,
                  width: '70%',
                  background: 'linear-gradient(90deg, transparent, rgba(244,114,182,0.6), rgba(192,132,252,0.6), transparent)',
                }}
              />

              {/* ── CTA Button ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2, type: 'spring', stiffness: 100 }}
              >
                <motion.button
                  onClick={onStart}
                  whileHover={{
                    scale: 1.1,
                    rotateY: 6,
                    boxShadow: '0 0 40px rgba(236,72,153,0.7), 0 0 80px rgba(168,85,247,0.4)',
                  }}
                  whileTap={{ scale: 0.93 }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative inline-flex items-center gap-2 sm:gap-3 px-7 sm:px-10 py-3 sm:py-4 rounded-full font-black text-white text-sm sm:text-base md:text-lg overflow-hidden"
                >
                  {/* button gradient bg */}
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #ec4899, #a855f7, #ec4899)',
                      backgroundSize: '200% 200%',
                    }}
                  />
                  {/* shimmer sweep */}
                  <motion.span
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%)',
                    }}
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                  />
                  <span className="relative flex items-center gap-3">
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Gift size={22} />
                    </motion.span>
                    START SURPRISE
                    <motion.span
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <Heart size={20} fill="white" />
                    </motion.span>
                  </span>
                </motion.button>
              </motion.div>

              {/* ── Pulsing tagline ── */}
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="mt-7 flex items-center justify-center gap-2"
              >
                <Star size={12} className="text-pink-400" fill="currentColor" />
                <span className="text-pink-300 text-xs font-semibold tracking-widest">MADE WITH ENDLESS LOVE</span>
                <Star size={12} className="text-purple-400" fill="currentColor" />
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
