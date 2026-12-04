import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CakeSlice,
  Flower2,
  Heart,
  LockKeyhole,
  Mail,
  Sparkles,
  Stars,
  X,
} from 'lucide-react'
import { birthday } from './data/birthday'
import { memories } from './data/memories'
import { useGameProgress } from './hooks/useGameProgress'
import { useMusic } from './hooks/useMusic'
import { Petals, Fireflies, FloatingHearts } from './components/Decorations'
import { GameHUD } from './components/GameHUD'
import { MusicPlayer } from './components/MusicPlayer'
import { Countdown } from './components/Countdown'
import { CatchTheLove } from './game/CatchTheLove'

type Scene =
  | 'welcome'
  | 'garden'
  | 'memory'
  | 'letter'
  | 'cake'
  | 'game'
  | 'secret'

const destinations = [
  { id: 'memory' as Scene, title: 'Memory Meadow', icon: Flower2, color: 'rose', description: 'Little moments in bloom' },
  { id: 'letter' as Scene, title: 'Love Letter Cottage', icon: Mail, color: 'lavender', description: 'A message sealed with love' },
  { id: 'cake' as Scene, title: 'Birthday Cake Corner', icon: CakeSlice, color: 'cream', description: 'Make a little wish' },
  { id: 'game' as Scene, title: 'Heart Collector', icon: Heart, color: 'pink', description: 'Catch the love' },
  { id: 'secret' as Scene, title: 'Secret Garden', icon: Stars, color: 'gold', description: 'Find the hidden place' },
]

export default function App() {
  const [scene, setScene] = useState<Scene>('welcome')
  const [entered, setEntered] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const progress = useGameProgress()
  const music = useMusic()

  const enter = () => {
    setEntered(true)
    setTimeout(() => setScene('garden'), 900)
    music.start()
  }

  const completeGame = useCallback((score: number) => {
    progress.mark('gameComplete')
    progress.mark('hearts', Math.max(progress.progress.hearts, score))
  }, [progress])

  const goTo = (next: Scene) => {
    if (next === 'memory') progress.mark('memoryVisited')
    setScene(next)
  }

  const resetProgress = () => {
    progress.reset()
  }

  const sceneProps = { progress, goTo }

  return (
    <main className={`app scene-${scene}`}>
      {scene !== 'welcome' && (
        <GameHUD
          hearts={progress.progress.hearts}
          discovered={progress.discovered}
          percentage={progress.percentage}
          onHome={() => setScene('garden')}
          onReset={resetProgress}
        />
      )}

      <div className="persistent-music">
        <MusicPlayer enabled={music.enabled} volume={music.volume} onToggle={music.toggle} onVolume={music.setVolume} />
      </div>

      {confetti && <Confetti />}

      <AnimatePresence mode="wait">
        {scene === 'welcome' && (
          <motion.section key="welcome" className="scene welcome-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }}>
            <Petals />
            <Fireflies />
            <div className="moon"><span /></div>
            <div className="welcome-cloud cloud-one" />
            <div className="welcome-cloud cloud-two" />
            <div className="welcome-garden" aria-hidden="true">
              <div className="garden-bush bush-left" />
              <div className="garden-bush bush-right" />
              <div className="garden-lantern lantern-left" />
              <div className="garden-lantern lantern-right" />
              <div className="garden-path" />
            </div>
            <div className="welcome-content">
              {/* <motion.div className="welcome-kicker" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }}>
                <Stars size={14} /> 06 — A TINY GAME
              </motion.div> */}
              <motion.h1 initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                {birthday.mainTitle}
              </motion.h1>
              <motion.p initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.55 }}>
                {birthday.tagline}
              </motion.p>
              <motion.button
                className="enter-button"
                onClick={enter}
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.75 }}
              >
                <span>ENTER YOUR LITTLE WORLD</span>
                <ArrowRight size={18} />
              </motion.button>
              <Countdown />
            </div>
            {entered && <div className="flower-transition" />}
          </motion.section>
        )}

        {scene === 'garden' && <GardenScene key="garden" {...sceneProps} />}
        {scene === 'memory' && <MemoryScene key="memory" onBack={() => setScene('garden')} />}
        {scene === 'letter' && (
          <LetterScene
            key="letter"
            onBack={() => setScene('garden')}
            onOpened={() => progress.mark('letterOpened')}
          />
        )}
        {scene === 'cake' && (
          <CakeScene
            key="cake"
            onBack={() => setScene('garden')}
            onComplete={() => {
              progress.mark('cakeComplete')
              setConfetti(true)
              setTimeout(() => setConfetti(false), 5000)
            }}
          />
        )}
        {scene === 'game' && (
          <CatchTheLove
            key="game"
            onBack={() => setScene('garden')}
            onComplete={completeGame}
          />
        )}
        {scene === 'secret' && <SecretScene key="secret" unlocked={progress.unlocked} onBack={() => setScene('garden')} />}
      </AnimatePresence>
    </main>
  )
}

function GardenScene({ progress, goTo }: { progress: ReturnType<typeof useGameProgress>; goTo: (scene: Scene) => void }) {
  return (
    <motion.section className="scene garden-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Petals />
      <Fireflies />
      <div className="garden-sun" />
      <div className="garden-island" />
      <div className="garden-map">
        <div className="map-heading">
          <p>WELCOME HOME, {birthday.recipientName.toUpperCase()}</p>
          <h1>Your little garden</h1>
        </div>
        <div className="destinations">
          {destinations.map((destination, index) => {
            const locked = destination.id === 'secret' && !progress.unlocked
            const Icon = destination.icon
            return (
              <motion.button
                key={destination.id}
                className={`destination destination-${destination.color}`}
                onClick={() => !locked && goTo(destination.id)}
                disabled={locked}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.12 + index * 0.08 }}
                aria-label={locked ? 'Secret Garden is locked' : `Visit ${destination.title}`}
              >
                <span className="destination-glow" />
                {locked ? (
                  <LockKeyhole className="destination-icon" />
                ) : (
                  <Icon className="destination-icon" />
                )}
                <strong>{destination.title}</strong>
                <span>{locked ? 'Complete the little journey' : destination.description}</span>
                {!locked && <small>EXPLORE <ArrowRight size={12} /></small>}
              </motion.button>
            )
          })}
        </div>
      </div>
      <div className="garden-progress">
        <div>
          <span>Journey progress</span>
          <strong>{progress.percentage}%</strong>
        </div>
        <div className="journey-bar"><span style={{ width: `${progress.percentage}%` }} /></div>
      </div>
    </motion.section>
  )
}

function MemoryScene({ onBack }: { onBack: () => void }) {
  const [selected, setSelected] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const memory = memories[selected]

  const change = (direction: number) => {
    setSelected((current) => (current + direction + memories.length) % memories.length)
  }

  return (
    <motion.section className="scene memory-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Petals />
      <div className="scene-title">
        <p>CHAPTER 01</p>
        <h1>Memory Meadow</h1>
        <span>Every little moment belongs here.</span>
      </div>
      <div className="polaroid-stage">
        {memories.map((item, index) => {
          const offset = index - selected
          return (
            <motion.button
              key={item.image}
              className="polaroid"
              onClick={() => { setSelected(index); setLightbox(true) }}
              animate={{ x: `${offset * 72}%`, scale: offset === 0 ? 1 : 0.78, rotate: offset * 5, opacity: Math.abs(offset) > 1 ? 0 : 1, zIndex: 10 - Math.abs(offset) }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              aria-label={`Open memory: ${item.caption || `memory ${index + 1}`}`}
            >
              <div className="polaroid-image">
                <img src={item.image} alt="" onError={(event) => { event.currentTarget.style.display = 'none' }} />
              </div>
              {item.caption && <strong>{item.caption}</strong>}
              {item.date && <span>{item.date}</span>}
            </motion.button>
          )
        })}
      </div>
      <div className="memory-nav">
        <button onClick={() => change(-1)} aria-label="Previous memory"><ArrowLeft /></button>
        <span>{selected + 1} / {memories.length}</span>
        <button onClick={() => change(1)} aria-label="Next memory"><ArrowRight /></button>
      </div>
      <AnimatePresence>
        {lightbox && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(false)}>
            <motion.div className="lightbox-card" initial={{ scale: 0.85, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(event) => event.stopPropagation()}>
              <button className="lightbox-close" onClick={() => setLightbox(false)} aria-label="Close memory"><X /></button>
              <img src={memory.image} alt={memory.caption || `Kenangan ${selected + 1}`} onError={(event) => { event.currentTarget.style.display = 'none' }} />
              {memory.caption && <h2>{memory.caption}</h2>}
              {memory.description && <p>{memory.description}</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <button className="back-fab" onClick={onBack}><ArrowLeft size={16} /> Garden</button>
    </motion.section>
  )
}

function LetterScene({ onBack, onOpened }: { onBack: () => void; onOpened: () => void }) {
  const [opened, setOpened] = useState(false)
  const [revealed, setRevealed] = useState('')

  useEffect(() => {
    if (!opened) return
    let index = 0
    const timer = window.setInterval(() => {
      index += 2
      setRevealed(birthday.letterMessage.slice(0, index))
      if (index >= birthday.letterMessage.length) window.clearInterval(timer)
    }, 24)
    return () => window.clearInterval(timer)
  }, [opened])

  const openLetter = () => {
    setOpened(true)
    onOpened()
  }

  return (
    <motion.section className="scene letter-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Petals />
      <div className="cottage">
        <div className="cottage-roof" />
        <div className="cottage-door"><span /></div>
        <div className="cottage-flower flower-a" />
        <div className="cottage-flower flower-b" />
      </div>
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div key="sealed" className="envelope-wrap" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ scale: 1.2, opacity: 0 }}>
            <p className="eyebrow">A LETTER WAITING FOR YOU</p>
            <button className="sealed-envelope" onClick={openLetter} aria-label="Open love letter">
              <span className="envelope-flap" />
              <span className="wax-seal"><Heart fill="currentColor" /></span>
              <strong>Untuk {birthday.recipientName}</strong>
            </button>
            <span className="tap-copy">Tap the envelope to open</span>
          </motion.div>
        ) : (
          <motion.div className="letter-positioner" key="letter" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.article className="letter-paper" initial={{ y: 40, scale: 0.9, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}>
              <div className="letter-flower">♡</div>
              <p>{revealed}<span className="type-cursor" /></p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
      <button className="back-fab" onClick={onBack}><ArrowLeft size={16} /> Garden</button>
    </motion.section>
  )
}

function CakeScene({ onBack, onComplete }: { onBack: () => void; onComplete: () => void }) {
  const [blown, setBlown] = useState(false)

  const blow = () => {
    if (blown) return
    setBlown(true)
    onComplete()
  }

  return (
    <motion.section className="scene cake-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <FloatingHearts count={blown ? 16 : 6} />
      <Petals />
      <div className="cake-title">
        <p className="birthday-greeting">{birthday.birthdayMessage}</p>
        <h1>{blown ? 'May all your wishes come true. ♡' : `Make a wish, ${birthday.recipientName}!`}</h1>
      </div>
      <div className="cake-wrap">
        <div className="cake-plate" />
        <div className="cake">
          <div className="cake-top">
            {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties}>✿</i>)}
          </div>
          <div className="cake-layer"><span /><span /><span /></div>
          <div className="candles">
            {Array.from({ length: 5 }, (_, i) => (
              <div className="candle" key={i}>
                {!blown && <i className="flame" />}
                {blown && i % 2 === 0 && <i className="smoke" />}
              </div>
            ))}
          </div>
        </div>
      </div>
      <button className={`blow-button ${blown ? 'done' : ''}`} onClick={blow} disabled={blown}>
        {blown ? 'WISH MADE ♡' : 'BLOW THE CANDLES'}
      </button>
      <button className="back-fab" onClick={onBack}><ArrowLeft size={16} /> Garden</button>
    </motion.section>
  )
}

function SecretScene({ unlocked, onBack }: { unlocked: boolean; onBack: () => void }) {
  return (
    <motion.section className={`scene secret-scene ${unlocked ? 'unlocked' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Fireflies />
      <div className="secret-light" />
      {!unlocked ? (
        <div className="locked-secret">
          <LockKeyhole />
          <p className="eyebrow">A PLACE NOT READY YET</p>
          <h1>This garden is still sleeping.</h1>
          <span>Open the letter, visit memories, make a wish, and catch the little hearts.</span>
        </div>
      ) : (
        <motion.article className="secret-message" initial={{ y: 30, scale: 0.92, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ delay: 0.35 }}>
          <Sparkles className="secret-sparkles" />
          <p className="eyebrow">YOU FOUND THE LITTLE SECRET!</p>
          <h1>Untuk <span>{birthday.recipientName},</span></h1>
          <p>{birthday.finalMessage}</p>
          <strong>{birthday.signature} ♡</strong>
        </motion.article>
      )}
      <button className="back-fab" onClick={onBack}><ArrowLeft size={16} /> Garden</button>
    </motion.section>
  )
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 42 }, (_, i) => (
        <i key={i} style={{ '--i': i, left: `${(i * 29) % 100}%`, animationDelay: `${(i % 10) * 0.08}s` } as React.CSSProperties} />
      ))}
    </div>
  )
}
