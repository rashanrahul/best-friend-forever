
import { useState } from 'react'
import BackgroundMusic from './BackgroundMusic'
import WelcomeScreen from './WelcomeScreen'
import GiftBox from './GiftBox'
import FriendshipLetter from './FriendshipLetter'
import MemoryGallery from './MemoryGallery'
import TeddyFriendship from './TeddyFriendship'
import FriendshipWishes from './FriendshipWishes'
import FinalSurprise from './FinalSurprise'

function App() {
  const [page, setPage] = useState(0)

  return (
    <>
    <BackgroundMusic />
      {page === 0 && (
        <WelcomeScreen onStart={() => setPage(1)} />
      )}

      {page === 1 && (
        <GiftBox onNext={() => setPage(2)} />
      )}

      {page === 2 && (
        <FriendshipLetter onNext={() => setPage(3)} />
      )}

      {page === 3 && (
        <MemoryGallery onNext={() => setPage(4)} />
      )}

      {page === 4 && (
        <TeddyFriendship onNext={() => setPage(5)} />
      )}

      {page === 5 && (
        <FriendshipWishes onNext={() => setPage(6)} />
      )}

      {page === 6 && (
        <FinalSurprise onReplay={() => setPage(0)} />
      )}
    </>
    
  )
}

export default App
