import Explain from '../learn/Explain.jsx'
import MovieCard from './MovieCard.jsx'

export default function MovieGrid({ movies, onSelect }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {/* @learn:start grid-map */}
      {movies.map((movie, index) => (
        <li key={movie.id}>
          <Explain lesson="card" when={index === 0}>
            <MovieCard movie={movie} onSelect={onSelect} />
          </Explain>
        </li>
      ))}
      {/* @learn:end grid-map */}
    </ul>
  )
}
