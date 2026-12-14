import { demoMovies, getDemoDetails, searchDemoMovies } from '../data/demoMovies.js'

// @learn:start api-config
const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'

export const isDemoMode = !API_KEY
// @learn:end api-config

// @learn:start api-request
// TMDB offers two kinds of key: a short "API Key" (sent in the URL)
// and a long "Read Access Token" that starts with eyJ (sent in a header)
const isAccessToken = API_KEY?.startsWith('eyJ')

async function request(path, params = {}) {
  const url = new URL(BASE_URL + path)
  const query = { language: 'he-IL', ...params }
  if (!isAccessToken) query.api_key = API_KEY
  url.search = new URLSearchParams(query)

  const headers = isAccessToken ? { Authorization: `Bearer ${API_KEY}` } : {}
  const response = await fetch(url, { headers })
  if (response.status === 401) {
    throw new Error('מפתח ה-API שגוי. בדקו את הקובץ .env והפעילו מחדש את npm run dev')
  }
  if (!response.ok) {
    throw new Error(`השרת החזיר שגיאה (${response.status})`)
  }
  return response.json()
}
// @learn:end api-request

// @learn:start api-now-playing
export async function getNowPlaying() {
  if (isDemoMode) return demoMovies
  const data = await request('/movie/now_playing', { region: 'IL' })
  return data.results
}
// @learn:end api-now-playing

// @learn:start api-search
export async function searchMovies(query) {
  if (isDemoMode) return searchDemoMovies(query)
  const data = await request('/search/movie', { query })
  return data.results
}
// @learn:end api-search

// @learn:start api-details
export async function getMovieDetails(id) {
  if (isDemoMode) return getDemoDetails(id)
  const details = await request(`/movie/${id}`, {
    append_to_response: 'credits,videos',
    // Without this, TMDB returns only Hebrew videos and many trailers go missing
    include_video_language: 'he,en,null',
  })

  // TMDB stores the overview and the official site per language, and in Hebrew
  // they are often missing, so fill them in from English
  if (!details.overview || !details.homepage) {
    const english = await request(`/movie/${id}`, { language: 'en-US' })
    details.overview ||= english.overview
    details.homepage ||= english.homepage
  }
  return details
}
// @learn:end api-details

// @learn:start api-image
export function imageUrl(path, size = 'w500') {
  return path ? `${IMAGE_URL}/${size}${path}` : null
}
// @learn:end api-image
