
import { useState, useRef, useEffect } from 'react'
import { Music, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'

function BackgroundMusic() {
  const [playing, setPlaying] = useState(false)
  const [autoTried, setAutoTried] = useState(false)
  const audioRef = useRef(null)

  // Auto-play on first user interaction anywhere on the page
  useEffect(() => {
    const tryAutoPlay = async () => {
      if (autoTried || !audioRef.current) return
      setAutoTried(true)
      try {
        await audioRef.current.play()
        setPlaying(true)
      } catch {}
    }

    // Try immediately (works if browser allows)
    tryAutoPlay()

    // Fallback: play on first touch/click
    const onInteract = () => {
      if (!playing) tryAutoPlay()
    }
    window.addEventListener('pointerdown', onInteract, { once: true })
    return () => window.removeEventListener('pointerdown', onInteract)
  }, [autoTried, playing])

  const toggleMusic = async () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setPlaying(true)
      } catch (error) {
        console.error('Music playback failed:', error)
      }
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    const handleEnded = () => setPlaying(false)
    audio?.addEventListener('ended', handleEnded)
    return () => {
      audio?.removeEventListener('ended', handleEnded)
      audio?.pause()
    }
  }, [])

  return (
    <>
      <audio ref={audioRef} src="/audio/background-music.mp3" loop />

      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.15, rotateY: 10 }}
        whileTap={{ scale: 0.9 }}
        className="fixed top-5 right-5 z-[100] flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-4 py-3 text-pink-600 shadow-xl border border-pink-200"
        style={{ transformStyle: 'preserve-3d' }}
        aria-label={playing ? 'Mute music' : 'Play music'}
      >
        {playing ? (
          <motion.span
            className="flex items-center gap-2"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Music size={20} />
            <span className="text-sm font-bold">♪ Playing</span>
          </motion.span>
        ) : (
          <span className="flex items-center gap-2">
            <VolumeX size={20} />
            <span className="text-sm font-bold">Music Off</span>
          </span>
        )}
      </motion.button>
    </>
  )
}

export default BackgroundMusic
