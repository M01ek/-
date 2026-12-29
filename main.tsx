import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import photo from './assets/photo.jpg'
import './style.css'

const LETTER = 'شتوره يا مريوم و انتي من احسن الناس الي اتكلمت معاها و عايزك تبقي احسن شخص في الدونيا و بتمني كده 🥹♥️'
// ms at which each stage begins: flash, dark, envelope, seal, flap, rise, unfold, photo, restart
const TIMES = [1200, 5200, 6000, 7800, 9000, 10400, 11900, 22500, 25500]
const ease = [0.22, 1, 0.36, 1] as const

function Experience({ restart }: { restart: () => void }) {
  const [s, set] = useState(0)
  const calm = useReducedMotion()
  useEffect(() => {
    const ids = TIMES.map((t, i) => window.setTimeout(() => set(i + 1), t))
    return () => ids.forEach(clearTimeout)
  }, [])
  const open = s >= 5
  const paper = s >= 7 ? { top: '-95%', height: '150%' } : s >= 6 ? { top: '-58%', height: '88%' } : { top: '7%', height: '86%' }

  return (
    <main>
      <AnimatePresence>
        {s === 1 && (
          <motion.section key="flash" className="scene" exit={{ opacity: 0, filter: 'blur(14px)' }} transition={{ duration: 1 }}>
            <motion.div className="burst" initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: calm ? 0.45 : [0, 1, 0.35, 0.75, 0.4], scale: 1 }} transition={{ duration: 1.3 }} />
            {!calm && <svg className="bolt" viewBox="0 0 100 200" preserveAspectRatio="none" aria-hidden>
              <path pathLength={1} d="M62 0 44 52 58 57 36 112 50 116 30 200" />
              <path pathLength={1} d="M44 52 18 78 24 88 6 112M58 57 80 90 74 98 92 130" />
            </svg>}
            {!calm && Array.from({ length: 28 }, (_, i) => {
              const a = i * 2.4, r = 90 + (i % 7) * 28
              return <motion.i key={i} className="spark" initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r, opacity: [0, 1, 0] }}
                transition={{ duration: 2 + (i % 4) * 0.4, ease: 'easeOut' }} />
            })}
            <motion.h1 initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.5, duration: 1.2, ease }}>علشان تستحقيها</motion.h1>
          </motion.section>
        )}

        {s >= 3 && s < 8 && (
          <motion.section key="mail" className="scene glow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.12, filter: 'blur(18px)' }} transition={{ duration: 1.6 }}>
            <motion.div className="env" initial={{ scale: 0.75, y: 60 }} animate={{ scale: 1, y: s >= 6 ? '30%' : 0 }} transition={{ duration: 1.6, ease }}>
              <div className="back" />
              <motion.div className="paper" initial={false} animate={paper} transition={{ duration: 1.5, ease }}>
                {s >= 7 && <>
                  <span className="rule" />
                  <p>{LETTER.split(' ').map((w, i) => (
                    <span key={i}><motion.span className="word" initial={{ opacity: 0, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ delay: 0.9 + i * 0.18, duration: 0.8 }}>{w}</motion.span>{' '}</span>
                  ))}</p>
                </>}
              </motion.div>
              <div className="front" />
              <motion.div className="flap" initial={false} animate={{ rotateX: open ? 180 : 0, zIndex: open ? 1 : 4 }}
                transition={{ rotateX: { duration: 1.3, ease: 'easeInOut' }, zIndex: { delay: open ? 0.65 : 0 } }} />
              <motion.svg className={'seal' + (s === 4 ? ' lit' : '')} viewBox="0 0 100 100" aria-label="M"
                animate={{ opacity: open ? 0 : 1, scale: open ? 1.15 : 1 }} transition={{ duration: 0.7 }}>
                <defs><radialGradient id="wax" cx="35%" cy="28%" r="80%">
                  <stop offset="0" stopColor="#ffc6d9" /><stop offset=".5" stopColor="#e4779c" /><stop offset="1" stopColor="#a63d66" />
                </radialGradient></defs>
                <path fill="url(#wax)" d="M50 3C62 1 68 11 78 13S95 24 93 35s8 20 2 31-3 20-15 23-17 12-29 9-22 2-30-8S3 77 7 65 1 45 9 35 11 17 23 14 38 5 50 3Z" />
                <circle cx="50" cy="50" r="31" fill="none" stroke="#a63d66" strokeWidth="3" opacity=".55" />
                <text x="50.8" y="65.2" fill="#ffd3e2">M</text><text x="50" y="64" fill="#8e2f55">M</text>
                <path d="M22 34Q32 16 52 15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
              </motion.svg>
            </motion.div>
            <motion.div className="caption" animate={{ y: s >= 6 ? 62 : 0 }} transition={{ duration: 1.5, ease }}>علشان ميموا</motion.div>
          </motion.section>
        )}

        {s >= 8 && (
          <motion.section key="photo" className="scene glow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1.5 }}>
            <motion.figure initial={{ opacity: 0, scale: 0.86, filter: 'blur(22px) brightness(1.8)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px) brightness(1)' }} transition={{ delay: 1.1, duration: 2.4, ease }}>
              <img src={photo} alt="صورتنا" />
            </motion.figure>
            {s >= 9 && <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} onClick={restart}>إعادة المفاجأة</motion.button>}
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  )
}

function App() {
  const [run, setRun] = useState(0)
  useEffect(() => { new Image().src = photo }, [])
  return <MotionConfig reducedMotion="user"><Experience key={run} restart={() => setRun(run + 1)} /></MotionConfig>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
