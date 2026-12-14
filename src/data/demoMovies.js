// Sample data for demo mode (no API key). These are fictional movies.

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const movies = [
  {
    id: 1,
    title: 'המסע אל הכוכב השקט',
    original_title: 'Journey to the Silent Star',
    release_date: '2026-11-20',
    vote_average: 7.8,
    runtime: 128,
    genres: ['מדע בדיוני', 'הרפתקאות'],
    overview: 'צוות חוקרים יוצא אל כוכב רחוק שממנו לא נשמע אף צליל, ומגלה שהשקט מסתיר סוד.',
    cast: ['שחקנית א׳', 'שחקן ב׳', 'שחקנית ג׳'],
  },
  {
    id: 2,
    title: 'הבלש מרחוב הרצל',
    original_title: 'The Herzl Street Detective',
    release_date: '2026-10-02',
    vote_average: 6.9,
    runtime: 104,
    genres: ['מתח', 'קומדיה'],
    overview: 'בלש פרטי מתחיל מנסה לפענח תעלומה שכונתית, ומגלה שכל השכנים קשורים אליה.',
    cast: ['שחקן ד׳', 'שחקנית ה׳'],
  },
  {
    id: 3,
    title: 'גלים',
    original_title: 'Waves',
    release_date: '2026-12-01',
    vote_average: 8.2,
    runtime: 96,
    genres: ['דרמה'],
    overview: 'שני אחים שלא דיברו עשר שנים נפגשים מחדש בעיר חוף קטנה.',
    cast: ['שחקן ו׳', 'שחקן ז׳'],
  },
  {
    id: 4,
    title: 'רובוט בגן הילדים',
    original_title: 'Robot in the Kindergarten',
    release_date: '2026-11-05',
    vote_average: 7.1,
    runtime: 89,
    genres: ['אנימציה', 'משפחה'],
    overview: 'רובוט ניקיון מתבלבל ומתחיל לעבוד כגננת, והילדים מלמדים אותו מה זה חברות.',
    cast: ['מדובב א׳', 'מדובבת ב׳'],
  },
  {
    id: 5,
    title: 'חצות במדבר',
    original_title: 'Midnight in the Desert',
    release_date: '2026-09-18',
    vote_average: 6.4,
    runtime: 112,
    genres: ['אימה'],
    overview: 'טיול לילי במדבר משתבש כשהמצפן מתחיל להצביע על כיוון שלא קיים.',
    cast: ['שחקנית ח׳', 'שחקן ט׳'],
  },
  {
    id: 6,
    title: 'הסימפוניה האחרונה',
    original_title: 'The Last Symphony',
    release_date: '2026-12-10',
    vote_average: 7.5,
    runtime: 131,
    genres: ['ביוגרפיה', 'מוזיקה'],
    overview: 'סיפורו של מנצח צעיר שמנסה להשלים יצירה שאביו לא הספיק לסיים.',
    cast: ['שחקן י׳', 'שחקנית כ׳'],
  },
]

export const demoMovies = movies.map((movie) => ({ ...movie, poster_path: null }))

export async function searchDemoMovies(query) {
  await wait(300)
  const q = query.toLowerCase()
  return demoMovies.filter(
    (movie) => movie.title.includes(query) || movie.original_title.toLowerCase().includes(q),
  )
}

// Returns the same shape as the TMDB details response, so the UI can treat both the same
export async function getDemoDetails(id) {
  await wait(300)
  const movie = demoMovies.find((m) => m.id === id)
  if (!movie) throw new Error('הסרט לא נמצא')
  return {
    ...movie,
    backdrop_path: null,
    genres: movie.genres.map((name, i) => ({ id: i, name })),
    credits: { cast: movie.cast.map((name, i) => ({ id: i, name, character: '' })) },
    videos: { results: [] },
  }
}
