import { useEffect, useRef, useState } from 'react'

// @learn:start yt-load-api
// Loads YouTube's player script only once, even when there are several players
let apiPromise = null

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      window.onYouTubeIframeAPIReady = () => resolve(window.YT)
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(script)
    })
  }
  return apiPromise
}
// @learn:end yt-load-api

// Gets a list of videos and plays the first one that is allowed to play.
// A video whose owner blocked it from playing on other sites triggers onError,
// and then we move on to the next one.
export default function YouTubePlayer({ videoKeys }) {
  // @learn:start yt-state
  const containerRef = useRef(null)
  const [index, setIndex] = useState(0)
  const currentKey = videoKeys[index]
  const allFailed = index >= videoKeys.length
  // @learn:end yt-state

  // @learn:start yt-effect
  useEffect(() => {
    if (!currentKey) return

    let player = null
    let cancelled = false
    const container = containerRef.current

    loadYouTubeApi().then((YT) => {
      if (cancelled) return
      // The YouTube player replaces the element it gets, so give it a new element
      // and not one that React manages
      const target = document.createElement('div')
      container.appendChild(target)

      player = new YT.Player(target, {
        videoId: currentKey,
        width: '100%',
        height: '100%',
        playerVars: { autoplay: 1, rel: 0, playsinline: 1 },
        events: {
          onError: () => setIndex((i) => i + 1),
        },
      })
    })

    return () => {
      cancelled = true
      player?.destroy()
      container.replaceChildren()
    }
  }, [currentKey])
  // @learn:end yt-effect

  // @learn:start yt-fallback
  if (allFailed) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-4 bg-black p-6 text-center">
        <p className="text-slate-300">בעלי הסרטון חסמו את הניגון שלו מחוץ ליוטיוב.</p>
        <a
          href={`https://www.youtube.com/watch?v=${videoKeys[0]}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-red-600 px-5 py-2 font-semibold hover:bg-red-500"
        >
          ▶ צפו ביוטיוב ↗
        </a>
      </div>
    )
  }
  // @learn:end yt-fallback

  return (
    <div className="bg-black">
      <div ref={containerRef} className="aspect-video w-full" />
      {index > 0 && (
        <p className="px-4 py-2 text-center text-sm text-slate-400">
          הסרטון הראשון חסום לניגון מחוץ ליוטיוב, אז מנגנים את החלופה הבאה.
        </p>
      )}
    </div>
  )
}
