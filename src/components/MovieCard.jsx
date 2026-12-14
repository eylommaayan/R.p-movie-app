import { imageUrl } from '../api/tmdb.js'

// @learn:start card-props
export default function MovieCard({ movie, onSelect }) {
  const poster = imageUrl(movie.poster_path, 'w342')
  const year = movie.release_date?.slice(0, 4)
  // @learn:end card-props

  // @learn:start card-button
  return (
    <button type="button" onClick={() => onSelect(movie.id)} className="group w-full text-start">
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-slate-800 shadow-lg">
        {/* @learn:start card-poster */}
        {poster ? (
          <img
            src={poster}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-red-900 to-slate-900 p-4 text-center text-lg font-bold">
            {movie.title}
          </div>
        )}
        {/* @learn:end card-poster */}

        {/* @learn:start card-rating */}
        {movie.vote_average > 0 && (
          <span className="absolute top-2 right-2 rounded-md bg-black/70 px-2 py-0.5 text-sm font-bold text-amber-400">
            ★ {movie.vote_average.toFixed(1)}
          </span>
        )}
        {/* @learn:end card-rating */}
      </div>
      <h3 className="mt-2 line-clamp-2 font-semibold group-hover:text-red-400">{movie.title}</h3>
      <p className="text-sm text-slate-400">{year}</p>
    </button>
  )
  // @learn:end card-button
}
