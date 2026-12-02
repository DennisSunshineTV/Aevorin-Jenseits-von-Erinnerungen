import { useEffect, useRef, useState } from 'react'

export default function App() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    const events = ['pointerdown', 'keydown']
    const stopWaiting = () => events.forEach((e) => window.removeEventListener(e, start))

    // Sofort versuchen; blockiert der Browser, bleiben die Listener für die erste Eingabe aktiv.
    function start() {
      audio.play().then(stopWaiting).catch(() => {})
    }

    events.forEach((e) => window.addEventListener(e, start))
    start()
    return stopWaiting
  }, [])

  function toggle() {
    const audio = audioRef.current
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }

  return (
    <main>
      <h1>Aevorin</h1>
      <p>Jenseits von Erinnerungen</p>

      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}musik.mp3`}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {/* stopPropagation: der Knopf soll nicht zusätzlich den Autostart auslösen */}
      <button
        onClick={toggle}
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {playing ? 'Musik aus' : 'Musik an'}
      </button>
    </main>
  )
}
