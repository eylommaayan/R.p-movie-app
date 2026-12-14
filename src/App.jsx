import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import DemoBanner from './components/DemoBanner.jsx'
import MovieGrid from './components/MovieGrid.jsx'
import MovieModal from './components/MovieModal.jsx'
import Footer from './components/Footer.jsx'
import Explain from './learn/Explain.jsx'
import LessonPanel from './learn/LessonPanel.jsx'
import { useDebounce } from './hooks/useDebounce.js'
import { getNowPlaying, searchMovies, isDemoMode } from './api/tmdb.js'

export default function App() {
  // @learn:start search-state
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)
  const requestKey = debouncedQuery.trim()
  // @learn:end search-state

  // @learn:start movies-state
  const [result, setResult] = useState({ key: null, movies: [], error: null })
  const isLoading = result.key !== requestKey
  // @learn:end movies-state

  // @learn:start selected-state
  const [selectedId, setSelectedId] = useState(null)
  // @learn:end selected-state

  // @learn:start fetch-effect
  useEffect(() => {
    let ignore = false
    const request = requestKey ? searchMovies(requestKey) : getNowPlaying()

    request
      .then((movies) => {
        if (!ignore) setResult({ key: requestKey, movies, error: null })
      })
      .catch((err) => {
        if (!ignore) setResult({ key: requestKey, movies: [], error: err.message })
      })

    return () => {
      ignore = true
    }
  }, [requestKey])
  // @learn:end fetch-effect

  // @learn:start app-layout
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        {isDemoMode && (
          <Explain lesson="demo">
            <DemoBanner />
          </Explain>
        )}

        <Explain lesson="search">
          <SearchBar value={query} onChange={setQuery} />
        </Explain>

        <Explain lesson="now-playing">
          {/* @learn:start section-title */}
          <h2 className="text-2xl font-bold">
            {requestKey ? `תוצאות חיפוש עבור "${requestKey}"` : 'עכשיו בקולנוע'}
          </h2>
          {/* @learn:end section-title */}
        </Explain>

        {/* @learn:start status-render */}
        {isLoading && (
          <div className="flex justify-center py-20">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-red-500" />
          </div>
        )}

        {!isLoading && result.error && (
          <p className="py-20 text-center text-red-400">{result.error}</p>
        )}

        {!isLoading && !result.error && result.movies.length === 0 && (
          <Explain lesson="status">
            <p className="py-20 text-center text-slate-400">לא נמצאו סרטים.</p>
          </Explain>
        )}
        {/* @learn:end status-render */}

        {!isLoading && result.movies.length > 0 && (
          <Explain lesson="grid">
            <MovieGrid movies={result.movies} onSelect={setSelectedId} />
          </Explain>
        )}
      </main>

      <Footer />

      {/* @learn:start modal-render */}
      {selectedId && (
        <MovieModal key={selectedId} movieId={selectedId} onClose={() => setSelectedId(null)} />
      )}
      {/* @learn:end modal-render */}

      <LessonPanel />
    </div>
  )
  // @learn:end app-layout
}
