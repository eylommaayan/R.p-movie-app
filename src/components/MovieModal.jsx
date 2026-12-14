import { useEffect, useState } from 'react'
import { getMovieDetails, imageUrl } from '../api/tmdb.js'
import Explain from '../learn/Explain.jsx'
import YouTubePlayer from './YouTubePlayer.jsx'

export default function MovieModal({ movieId, onClose }) {
  // @learn:start modal-fetch
  const [details, setDetails] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    getMovieDetails(movieId)
      .then((data) => {
        if (!ignore) setDetails(data)
      })
      .catch((err) => {
        if (!ignore) setError(err.message)
      })
    return () => {
      ignore = true
    }
  }, [movieId])
  // @learn:end modal-fetch

  // @learn:start modal-escape
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])
  // @learn:end modal-escape

  return (
    // @learn:start modal-overlay
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-slate-900 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* @learn:end modal-overlay */}
        <div className="absolute top-3 left-3 z-10">
          <Explain lesson="modal">
            {/* @learn:start modal-close-button */}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-black/60 px-3 py-1.5 text-white hover:bg-black/90"
              aria-label="סגור"
            >
              ✕
            </button>
            {/* @learn:end modal-close-button */}
          </Explain>
        </div>

        {!details && !error && <p className="p-10 text-center text-slate-400">טוען פרטים...</p>}
        {error && <p className="p-10 text-center text-red-400">{error}</p>}
        {details && <MovieDetails details={details} />}
      </div>
    </div>
  )
}

// The order in which video types are shown: trailers first, then teasers and clips
const VIDEO_ORDER = ['Trailer', 'Teaser', 'Clip', 'Featurette', 'Behind the Scenes']

function MovieDetails({ details }) {
  const backdrop = imageUrl(details.backdrop_path, 'w1280')
  const poster = imageUrl(details.poster_path, 'w342')

  // The list of videos to try playing (null = no video is playing)
  const [playlist, setPlaylist] = useState(null)
  // Videos whose thumbnail failed to load (removed from YouTube)
  const [brokenKeys, setBrokenKeys] = useState([])

  // @learn:start modal-trailer
  const youtubeVideos = (details.videos?.results ?? [])
    .filter((video) => video.site === 'YouTube' && !brokenKeys.includes(video.key))
    .sort((a, b) => rank(a) - rank(b))

  // Trailers first, then teasers: if one is blocked, the player moves on to the next
  const trailerKeys = youtubeVideos
    .filter((video) => video.type === 'Trailer' || video.type === 'Teaser')
    .map((video) => video.key)
  // @learn:end modal-trailer

  // @learn:start external-links
  const searchTitle = encodeURIComponent(`${details.original_title} ${details.release_date?.slice(0, 4) ?? ''}`)
  const externalLinks = [
    details.imdb_id && {
      label: 'IMDb',
      href: `https://www.imdb.com/title/${details.imdb_id}/`,
      className: 'bg-yellow-400 text-black hover:bg-yellow-300',
    },
    details.homepage && {
      label: 'האתר הרשמי',
      href: details.homepage,
      className: 'bg-white/10 hover:bg-white/20',
    },
    {
      label: 'כל הסרטונים ביוטיוב',
      href: `https://www.youtube.com/results?search_query=${searchTitle}`,
      className: 'bg-white/10 hover:bg-white/20',
    },
    {
      label: 'TMDB',
      href: `https://www.themoviedb.org/movie/${details.id}`,
      className: 'bg-white/10 hover:bg-white/20',
    },
  ].filter(Boolean)
  // @learn:end external-links

  // Demo movies are not on these sites, so no links are shown for them
  const isDemoMovie = !details.imdb_id && !details.poster_path

  return (
    <>
      {/* @learn:start trailer-player */}
      {playlist ? (
        <Explain lesson="youtube-player">
          <YouTubePlayer key={playlist.join()} videoKeys={playlist} />
        </Explain>
      ) : (
        backdrop && <img src={backdrop} alt="" className="h-56 w-full object-cover opacity-60 sm:h-72" />
      )}
      {/* @learn:end trailer-player */}

      <div
        className={`flex flex-col gap-6 p-6 sm:flex-row ${backdrop && !playlist ? 'sm:-mt-24' : ''}`}
      >
        {poster && (
          <img src={poster} alt={details.title} className="relative hidden w-40 shrink-0 self-start rounded-xl shadow-xl sm:block" />
        )}

        <Explain lesson="modal-details">
          <div className="relative space-y-4">
            <div>
              <h2 className="text-3xl font-extrabold">{details.title}</h2>
              {details.original_title !== details.title && (
                <p dir="ltr" className="text-end text-slate-400">{details.original_title}</p>
              )}
            </div>

            <p className="text-sm text-slate-300">
              {details.release_date?.slice(0, 4)}
              {details.runtime > 0 && ` · ${details.runtime} דקות`}
              {details.vote_average > 0 && ` · ★ ${details.vote_average.toFixed(1)}`}
            </p>

            {/* @learn:start modal-genres */}
            <div className="flex flex-wrap gap-2">
              {details.genres.map((genre) => (
                <span key={genre.id} className="rounded-full bg-red-500/20 px-3 py-1 text-sm text-red-300">
                  {genre.name}
                </span>
              ))}
            </div>
            {/* @learn:end modal-genres */}

            <p className="leading-7 text-slate-200">{details.overview || 'אין תקציר זמין.'}</p>

            {/* @learn:start modal-cast */}
            {details.credits?.cast.length > 0 && (
              <div>
                <h3 className="mb-1 font-semibold">שחקנים</h3>
                <p className="text-slate-300">
                  {details.credits.cast
                    .slice(0, 6)
                    .map((actor) => actor.name)
                    .join(', ')}
                </p>
              </div>
            )}
            {/* @learn:end modal-cast */}

            {/* @learn:start trailer-buttons */}
            {trailerKeys.length > 0 && !playlist && (
              <button
                type="button"
                onClick={() => setPlaylist(trailerKeys)}
                className="rounded-full bg-red-600 px-5 py-2 font-semibold hover:bg-red-500"
              >
                ▶ צפו בטריילר
              </button>
            )}
            {/* @learn:end trailer-buttons */}
          </div>
        </Explain>
      </div>

      {youtubeVideos.length > 0 && (
        <Explain lesson="videos">
          <section className="px-6 pb-6">
            <h3 className="mb-3 font-semibold">סרטונים ({youtubeVideos.length})</h3>
            {/* @learn:start video-list */}
            <ul className="flex snap-x gap-3 overflow-x-auto pb-2">
              {youtubeVideos.map((video) => (
                <li key={video.id} className="w-56 shrink-0 snap-start">
                  <button
                    type="button"
                    onClick={() => setPlaylist([video.key])}
                    className="group w-full text-start"
                  >
                    <div className="relative aspect-video overflow-hidden rounded-lg bg-slate-800">
                      <img
                        src={`https://i.ytimg.com/vi/${video.key}/mqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        // A video removed from YouTube has no thumbnail, so remember it and hide it
                        onError={() => setBrokenKeys((keys) => [...keys, video.key])}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-3xl opacity-80 group-hover:opacity-100">
                        {playlist?.[0] === video.key ? '🔊' : '▶'}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm">{video.name}</p>
                    <p className="text-xs text-slate-400">{video.type}</p>
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${video.key}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-sky-400 hover:underline"
                  >
                    פתחו ביוטיוב ↗
                  </a>
                </li>
              ))}
            </ul>
            {/* @learn:end video-list */}
          </section>
        </Explain>
      )}

      {!isDemoMovie && (
        <Explain lesson="links">
          <nav className="flex flex-wrap gap-3 border-t border-white/10 px-6 py-5">
            {/* @learn:start external-links-render */}
            {externalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${link.className}`}
              >
                {link.label} ↗
              </a>
            ))}
            {/* @learn:end external-links-render */}
          </nav>
        </Explain>
      )}
    </>
  )
}

function rank(video) {
  const index = VIDEO_ORDER.indexOf(video.type)
  const typeRank = index === -1 ? VIDEO_ORDER.length : index
  return typeRank * 2 + (video.official ? 0 : 1)
}
