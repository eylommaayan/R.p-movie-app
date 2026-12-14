// The content of every lesson. Each step points to a marker in the code
// (a "@learn:start <name>" comment), and the panel shows the real lines between the start and end markers.

export const lessons = {
  overview: {
    title: 'מאיפה הכל מתחיל?',
    concepts: ['createRoot', 'StrictMode', 'Context', 'JSX'],
    summary:
      'כל אפליקציית React מתחילה בקובץ אחד שמחבר את React לדף ה-HTML. משם React מצייר את הקומפוננטה הראשית (App), ו-App מרכיבה את כל שאר הקומפוננטות כמו קוביות לגו.',
    steps: [
      {
        marker: 'main-render',
        title: 'חיבור React לדף',
        note: 'createRoot מקבל את האלמנט <div id="root"> מתוך index.html, ו-render מצייר בתוכו את האפליקציה. LearnProvider עוטף את App כדי שכל קומפוננטה תוכל לדעת אם מצב הלימוד פעיל. StrictMode הוא כלי פיתוח שמריץ בדיקות נוספות ולא משפיע על המשתמש.',
      },
      {
        marker: 'app-layout',
        title: 'המבנה של App',
        note: 'זה ה-JSX ש-App מחזירה: כותרת (Header), תיבת חיפוש, כותרת מקטע, רשת סרטים וחלון פרטים. שימו לב שכל רכיב עטוף ב-<Explain>, ובזכותו מופיע הכפתור </> שלחצתם עליו.',
      },
    ],
  },

  tailwind: {
    title: 'עיצוב עם Tailwind',
    concepts: ['className', 'Tailwind CSS', 'responsive'],
    summary:
      'בפרויקט אין קובצי CSS נפרדים לכל רכיב. העיצוב נכתב ישירות ב-className בעזרת מחלקות קטנות של Tailwind, וכל מחלקה עושה דבר אחד.',
    steps: [
      {
        marker: 'header-title',
        title: 'כותרת האתר',
        note: 'text-2xl קובע את גודל הטקסט, font-extrabold את העובי, ו-text-red-500 את הצבע. sm:text-3xl פירושו "ממסך בגודל sm ומעלה, הגדל ל-3xl", וכך עובד עיצוב רספונסיבי ב-Tailwind. ב-React כותבים className במקום class, כי class היא מילה שמורה ב-JavaScript.',
      },
    ],
  },

  'learn-mode': {
    title: 'מצב לימוד (איך הכפתור הזה עובד)',
    concepts: ['useState', 'Context', 'localStorage', 'children'],
    summary:
      'מצב הלימוד הוא בעצמו דוגמה טובה ל-State גלובלי: הכפתור בכותרת משנה ערך אחד, וכל הרכיבים באפליקציה מגיבים לשינוי.',
    steps: [
      {
        marker: 'learn-toggle-button',
        title: 'הכפתור',
        note: 'onClick={toggle} מפעיל פונקציה בכל לחיצה. הטקסט והצבע נקבעים לפי enabled בעזרת אופרטור טרינארי (תנאי ? אם כן : אם לא). aria-pressed אומר לקורא מסך שזה כפתור הפעלה/כיבוי.',
      },
      {
        marker: 'learn-provider-state',
        title: 'ה-State שמאחורי הכפתור',
        note: 'useState שומר את המצב. הערך ההתחלתי נקרא מ-localStorage, כך שהבחירה נשמרת גם אחרי רענון. כשקוראים ל-setEnabled, React מצייר מחדש את כל מי שמשתמש בערך.',
      },
      {
        marker: 'learn-context',
        title: 'Context: שיתוף בלי להעביר props',
        note: 'createContext יוצר "ערוץ" משותף. במקום להעביר את enabled כ-prop מרכיב לרכיב, כל רכיב שקורא ל-useLearn() מקבל אותו ישירות.',
      },
      {
        marker: 'explain-wrapper',
        title: 'הקומפוננטה Explain',
        note: 'כשמצב הלימוד כבוי היא מחזירה את children כמו שהם, בלי שום תוספת. כשהוא פעיל היא עוטפת אותם במסגרת מקווקוות ומוסיפה את הכפתור </>. stopPropagation מונע מהלחיצה להגיע גם לרכיב שמתחת, למשל לכרטיס הסרט.',
      },
      {
        marker: 'snippet-extract',
        title: 'איך הפאנל מוצא את שורות הקוד',
        note: 'Vite טוען את קובצי הקוד כטקסט (import.meta.glob עם ?raw). הפונקציה מחפשת את הערות הסימון @learn:start ו-@learn:end ומחזירה את השורות שביניהן עם מספרי השורות האמיתיים. לכן ההסבר תמיד מתאים לקוד, גם אחרי שתשנו אותו.',
      },
    ],
  },

  demo: {
    title: 'מפתח API ומצב הדגמה',
    concepts: ['import.meta.env', '.env', 'conditional rendering'],
    summary:
      'כדי לקבל נתונים מ-TMDB צריך מפתח אישי. בלי מפתח האפליקציה לא קורסת: היא עוברת למצב הדגמה עם נתונים לדוגמה.',
    steps: [
      {
        marker: 'api-config',
        title: 'קריאת המפתח',
        note: 'Vite קורא את הקובץ .env וחושף לקוד רק משתנים שמתחילים ב-VITE_. אם המפתח חסר, isDemoMode הוא true. שימו לב: מפתח שמוטמע בצד הלקוח גלוי לכל מי שפותח את האתר, וזה מקובל רק במפתחות ציבוריים כמו זה.',
      },
      {
        marker: 'demo-banner',
        title: 'ההודעה הצהובה',
        note: 'ב-App ההודעה מוצגת רק כש-isDemoMode נכון, בעזרת {isDemoMode && <DemoBanner />}. האופרטור && מציג את הצד הימני רק כשהצד השמאלי אמת.',
      },
    ],
  },

  search: {
    title: 'תיבת החיפוש',
    concepts: ['controlled input', 'props', 'useState', 'debounce', 'custom hook'],
    summary:
      'החיפוש עובר דרך שלושה שלבים: התיבה מעדכנת State, ה-State עובר "השהיה" (debounce), ורק אז נשלחת בקשה לשרת. ההשהיה חוסכת בקשה על כל אות שמקלידים.',
    steps: [
      {
        marker: 'search-input',
        title: 'Input מבוקר (Controlled)',
        note: 'value={value} אומר שהטקסט בתיבה מגיע מה-State. onChange נקרא בכל הקשה, ו-event.target.value הוא הטקסט החדש. SearchBar לא מחזיקה State משלה: היא מקבלת את value ואת onChange כ-props מ-App.',
      },
      {
        marker: 'search-clear',
        title: 'כפתור הניקוי ✕',
        note: 'הכפתור מוצג רק כשיש טקסט (value && ...). לחיצה קוראת ל-onChange עם מחרוזת ריקה, ה-State מתאפס, והאפליקציה חוזרת להציג את הסרטים שבקולנוע.',
      },
      {
        marker: 'search-state',
        title: 'ה-State ב-App',
        note: 'query מתעדכן מיד בכל הקשה. debouncedQuery מתעדכן רק אחרי 500ms בלי הקלדה. trim() מוחק רווחים מההתחלה ומהסוף, כדי שחיפוש של רווח בלבד לא ישלח בקשה.',
      },
      {
        marker: 'debounce-hook',
        title: 'ה-Hook useDebounce',
        note: 'זה Hook שכתבנו בעצמנו. בכל שינוי של value מופעל טיימר חדש, ופונקציית הניקוי (return () => clearTimeout) מבטלת את הטיימר הקודם. כך הערך מתעדכן רק כשמפסיקים להקליד.',
      },
    ],
  },

  'now-playing': {
    title: 'משיכת הסרטים מהשרת',
    concepts: ['useEffect', 'fetch', 'async/await', 'Promise'],
    summary:
      'הכותרת משתנה לפי החיפוש, ומאחוריה עובד useEffect: בכל פעם שהחיפוש משתנה, האפליקציה מבקשת מ-TMDB את הרשימה המתאימה.',
    steps: [
      {
        marker: 'section-title',
        title: 'כותרת דינמית',
        note: 'אם יש טקסט חיפוש מוצגת "תוצאות חיפוש", ואם אין מוצגת "עכשיו בקולנוע". הסימן `...${}` הוא Template Literal, שמשלב משתנה בתוך מחרוזת.',
      },
      {
        marker: 'fetch-effect',
        title: 'useEffect: מתי לשלוח בקשה',
        note: 'האפקט רץ בכל פעם ש-requestKey משתנה (זה מה שכתוב במערך התלויות בסוף). אם יש חיפוש נקראת searchMovies, ואם אין נקראת getNowPlaying. המשתנה ignore מונע מצב שבו תשובה ישנה ואיטית דורסת תשובה חדשה.',
      },
      {
        marker: 'api-now-playing',
        title: 'הבקשה לסרטים שבקולנוע',
        note: 'הנתיב /movie/now_playing מחזיר את הסרטים שמוקרנים עכשיו, ו-region: IL מסנן לפי ישראל. await מחכה לתשובה, ו-data.results הוא מערך הסרטים.',
      },
      {
        marker: 'api-request',
        title: 'פונקציית הבקשה הכללית',
        note: 'כל הקריאות לשרת עוברות כאן. URLSearchParams בונה את כתובת הבקשה (?api_key=...&language=he-IL). response.ok בודק שהשרת החזיר הצלחה, ואם לא, נזרקת שגיאה שתגיע ל-.catch ב-App. סטטוס 401 פירושו מפתח שגוי, ולכן יש לו הודעה משלו. TMDB נותנים שני סוגי מפתחות: מפתח קצר שנשלח בכתובת, ו-Token ארוך שנשלח בכותרת Authorization. הקוד מזהה לבד באיזה מהם מדובר.',
      },
    ],
  },

  status: {
    title: 'טעינה, שגיאה ותוצאה ריקה',
    concepts: ['derived state', 'conditional rendering'],
    summary:
      'אפליקציה טובה מראה למשתמש מה קורה: ספינר בזמן טעינה, הודעה כשיש שגיאה, והודעה כשאין תוצאות.',
    steps: [
      {
        marker: 'movies-state',
        title: 'State נגזר (Derived State)',
        note: 'אין State נפרד בשם isLoading. הוא מחושב: אם התוצאה השמורה שייכת לחיפוש אחר מהנוכחי, אנחנו עדיין טוענים. פחות State אומר פחות מקומות שבהם משהו יכול לצאת מסונכרן.',
      },
      {
        marker: 'status-render',
        title: 'שלושת המצבים',
        note: 'כל בלוק מוצג רק כשהתנאי שלו מתקיים. הספינר הוא div עגול עם animate-spin של Tailwind.',
      },
    ],
  },

  grid: {
    title: 'רשת הסרטים',
    concepts: ['map', 'key', 'props', 'CSS Grid'],
    summary:
      'מערך של סרטים הופך לרשימת כרטיסים בעזרת map. ב-React זו הדרך המקובלת להציג רשימות.',
    steps: [
      {
        marker: 'grid-map',
        title: 'map: ממערך לרכיבים',
        note: 'לכל סרט במערך נוצר <li> עם MovieCard. ה-key עוזר ל-React לזהות כל פריט ברשימה ולעדכן רק את מה שהשתנה, ולכן הוא חייב להיות ייחודי (כאן movie.id). שימו לב ל-when={index === 0}: רק הכרטיס הראשון מקבל כפתור הסבר, כדי לא להציף את המסך.',
      },
      {
        marker: 'movies-state',
        title: 'מאיפה מגיעים הסרטים',
        note: 'result.movies הוא המערך שחזר מהשרת ב-useEffect. App מעבירה אותו ל-MovieGrid כ-prop בשם movies, יחד עם setSelectedId כ-onSelect.',
      },
    ],
  },

  card: {
    title: 'כרטיס סרט',
    concepts: ['props', 'optional chaining', 'lifting state up'],
    summary:
      'כל כרטיס מקבל סרט אחד ומציג פוסטר, דירוג, שם ושנה. לחיצה עליו פותחת את חלון הפרטים.',
    steps: [
      {
        marker: 'card-props',
        title: 'קבלת props',
        note: 'הסוגריים המסולסלים { movie, onSelect } הם Destructuring: שולפים את ה-props לפי שם. ה-?. (Optional Chaining) מונע קריסה אם אין לסרט תאריך יציאה.',
      },
      {
        marker: 'card-poster',
        title: 'פוסטר, או גיבוי כשאין תמונה',
        note: 'אם יש תמונה מוצג <img>, ואם אין מוצג ריבוע צבעוני עם שם הסרט. loading="lazy" אומר לדפדפן לטעון את התמונה רק כשהיא מתקרבת למסך. group-hover:scale-105 מגדיל את התמונה כשהעכבר מעל הכרטיס כולו.',
      },
      {
        marker: 'card-rating',
        title: 'הדירוג',
        note: 'toFixed(1) מעגל לספרה אחת אחרי הנקודה (7.832 הופך ל-7.8). הדירוג מוצג רק אם הוא גדול מ-0.',
      },
      {
        marker: 'selected-state',
        title: 'לחיצה, והרמת State למעלה',
        note: 'הכרטיס לא פותח את החלון בעצמו. הוא קורא ל-onSelect(movie.id), שהיא בעצם setSelectedId של App. ה-State של "איזה סרט נבחר" יושב ב-App כי גם החלון צריך אותו. זה נקרא Lifting State Up.',
      },
      {
        marker: 'modal-render',
        title: 'פתיחת החלון',
        note: 'ברגע ש-selectedId אינו null, החלון מוצג. key={selectedId} גורם ל-React ליצור חלון חדש לכל סרט, כך שה-State הפנימי שלו מתאפס.',
      },
    ],
  },

  modal: {
    title: 'חלון הפרטים (Modal)',
    concepts: ['useEffect cleanup', 'event listeners', 'stopPropagation'],
    summary: 'יש שלוש דרכים לסגור את החלון: כפתור ✕, לחיצה על הרקע הכהה, ומקש Escape.',
    steps: [
      {
        marker: 'modal-close-button',
        title: 'כפתור הסגירה',
        note: 'onClose הגיע מ-App כ-prop. הוא מאפס את selectedId ל-null, ולכן החלון נעלם. aria-label נותן לכפתור שם לקוראי מסך, כי ✕ לבדו לא אומר כלום.',
      },
      {
        marker: 'modal-overlay',
        title: 'לחיצה על הרקע',
        note: 'הרקע הכהה סוגר את החלון בלחיצה. כדי שלחיצה בתוך החלון לא תסגור אותו, ה-div הפנימי קורא ל-event.stopPropagation(), שעוצר את "בעבוע" האירוע אל ההורה.',
      },
      {
        marker: 'modal-escape',
        title: 'מקש Escape',
        note: 'האפקט מוסיף מאזין למקלדת על כל החלון. פונקציית הניקוי (return) מסירה את המאזין כשהחלון נסגר. בלי ניקוי היו מצטברים מאזינים בכל פתיחה.',
      },
      {
        marker: 'modal-fetch',
        title: 'טעינת הפרטים',
        note: 'אותו דפוס של useEffect עם ignore כמו ברשימה הראשית, הפעם עבור סרט אחד לפי movieId.',
      },
    ],
  },

  'modal-details': {
    title: 'תוכן חלון הפרטים',
    concepts: ['append_to_response', 'map', 'filter', 'find', 'iframe'],
    summary:
      'בבקשה אחת לשרת מקבלים את פרטי הסרט, את השחקנים ואת הסרטונים, ואז מעבדים אותם עם פונקציות של מערכים.',
    steps: [
      {
        marker: 'api-details',
        title: 'בקשה אחת, הרבה מידע',
        note: 'append_to_response: credits,videos מוסיף לתשובה גם את רשימת השחקנים ואת הסרטונים. include_video_language מבקש סרטונים בעברית, באנגלית ובלי שפה, כי אחרת TMDB מחזיר רק סרטונים בעברית ורוב הטריילרים חסרים. אם חסרים תקציר או אתר רשמי בעברית, נשלחת בקשה נוספת באנגלית. האופרטור ||= ממלא ערך רק אם הוא ריק.',
      },
      {
        marker: 'modal-genres',
        title: 'ז׳אנרים: map',
        note: 'כל ז׳אנר במערך הופך לתגית. גם כאן יש key ייחודי.',
      },
      {
        marker: 'modal-cast',
        title: 'שחקנים: slice, map, join',
        note: 'שרשרת פעולות: slice(0, 6) לוקח את 6 הראשונים, map שולף רק את השם, ו-join מחבר הכל למחרוזת אחת עם פסיקים.',
      },
      {
        marker: 'modal-trailer',
        title: 'בחירת הטריילרים',
        note: 'קודם filter משאיר רק סרטוני YouTube שלא נמחקו, ו-sort מסדר אותם: טריילרים רשמיים קודם. אחר כך בונים את trailerKeys, רשימה של כל הטריילרים והטיזרים לפי הסדר. הנגן ינסה אותם אחד אחרי השני עד שימצא אחד שמותר לנגן.',
      },
      {
        marker: 'trailer-buttons',
        title: 'כפתור הטריילר',
        note: 'לחיצה שומרת ב-State את כל רשימת הטריילרים (setPlaylist). כש-playlist לא ריק, במקום תמונת הרקע מוצג הנגן. הכפתור מוצג רק אם יש לפחות טריילר אחד, ונעלם כשהנגן כבר פתוח.',
      },
      {
        marker: 'trailer-player',
        title: 'נגן YouTube מוטמע',
        note: 'key={playlist.join()} גורם ל-React ליצור נגן חדש בכל פעם שהרשימה משתנה, כך שהוא מתחיל שוב מהסרטון הראשון. איך הנגן עצמו עובד מוסבר בשיעור "נגן YouTube חכם".',
      },
    ],
  },

  footer: {
    title: 'הפוטר וקישורים חיצוניים',
    concepts: ['array of objects', 'map', 'target="_blank"', 'rel'],
    summary:
      'הקישורים בפוטר לא כתובים אחד אחד ב-JSX. הם שמורים במערך, ו-map הופך כל פריט לקישור. כדי להוסיף קישור חדש מספיק להוסיף שורה למערך.',
    steps: [
      {
        marker: 'footer-links',
        title: 'הנתונים: מערך של אובייקטים',
        note: 'לכל קישור יש label (הטקסט שמוצג) ו-href (הכתובת). המערך מוגדר מחוץ לקומפוננטה כי הוא לא משתנה, ולכן אין סיבה ליצור אותו מחדש בכל ציור.',
      },
      {
        marker: 'footer-map',
        title: 'התצוגה: map ותגית a',
        note: 'target="_blank" פותח את הקישור בלשונית חדשה, כדי שהמשתמש לא יעזוב את האפליקציה. rel="noopener noreferrer" הוא הגנת אבטחה: הוא מונע מהאתר החדש לשלוט בלשונית שלנו. ה-key כאן הוא הכתובת, כי היא ייחודית לכל קישור.',
      },
    ],
  },

  videos: {
    title: 'סרטוני הסרט מיוטיוב',
    concepts: ['filter', 'sort', 'map', 'State משותף', 'overflow-x-auto'],
    summary:
      'TMDB מחזיר את כל הסרטונים הרשמיים של הסרט: טריילרים, טיזרים, קטעים ומאחורי הקלעים. מציגים אותם בשורה שאפשר לגלול לצדדים, ולחיצה על סרטון מנגנת אותו בנגן שבראש החלון.',
    steps: [
      {
        marker: 'modal-trailer',
        title: 'סינון ומיון הסרטונים',
        note: 'filter משאיר רק סרטוני YouTube שלא נמחקו. סרטון שהתמונה שלו לא נטענה (onError) נכנס למערך brokenKeys ומסונן החוצה. sort מסדר אותם בעזרת הפונקציה rank: קודם לפי סוג (טריילר לפני טיזר לפני קטע), ובתוך כל סוג הסרטונים הרשמיים קודם. sort משווה כל פעם שני פריטים: תוצאה שלילית אומרת ש-a בא לפני b.',
      },
      {
        marker: 'video-list',
        title: 'רשימת הסרטונים',
        note: 'לכל סרטון מוצגת התמונה הממוזערת שלו. יוטיוב שומר אותה בכתובת קבועה: i.ytimg.com/vi/<מזהה>/mqdefault.jpg. לחיצה קוראת ל-setPlaylist עם רשימה של סרטון אחד. כפתור הטריילר משתמש באותו State, ולכן שניהם שולטים באותו נגן. overflow-x-auto מאפשר גלילה לצדדים, ו-snap-x גורם לגלילה לעצור בדיוק על כרטיס.',
      },
      {
        marker: 'trailer-player',
        title: 'הנגן',
        note: 'הנגן מנגן את הרשימה שב-playlist. מספיק לעדכן ערך אחד ב-State וכל הממשק מתעדכן: הנגן מחליף סרטון, והאייקון 🔊 עובר לסרטון שנבחר.',
      },
    ],
  },
  links: {
    title: 'קישורים: IMDb, האתר הרשמי ויוטיוב',
    concepts: ['filter(Boolean)', 'encodeURIComponent', 'imdb_id', 'homepage'],
    summary:
      'TMDB מחזיר את מזהה הסרט ב-IMDb ואת כתובת האתר הרשמי שלו, אבל לא לכל סרט יש את שניהם. לכן בונים רשימת קישורים שמסננת לבד את מה שחסר.',
    steps: [
      {
        marker: 'external-links',
        title: 'בניית הרשימה',
        note: 'details.imdb_id && {...} מחזיר את האובייקט רק אם יש מזהה IMDb, ואחרת מחזיר ערך ריק (undefined או מחרוזת ריקה). בסוף filter(Boolean) מוחק מהמערך את כל הערכים הריקים. זה טריק נפוץ לבניית רשימה עם פריטים שמופיעים רק לפעמים. encodeURIComponent הופך את שם הסרט לטקסט שמותר לשים בכתובת חיפוש.',
      },
      {
        marker: 'external-links-render',
        title: 'הצגת הקישורים',
        note: 'map רגיל, כמו בפוטר. לכל קישור יש className משלו, וכך IMDb מקבל את הצהוב המוכר שלו. target="_blank" פותח בלשונית חדשה, ו-rel="noopener noreferrer" מגן על הלשונית שלנו.',
      },
    ],
  },

  'youtube-player': {
    title: 'נגן YouTube חכם',
    concepts: ['useRef', 'useEffect cleanup', 'external script', 'onError', 'Promise'],
    summary:
      'אולפנים רבים חוסמים את הטריילר הרשמי שלהם מניגון באתרים אחרים, ואז יוטיוב מציג "Video unavailable" (שגיאה 150 או 151). אין דרך לדעת מראש איזה סרטון חסום, ולכן הנגן מנסה: אם סרטון נכשל, הוא עובר לבא בתור. אם כולם חסומים, מוצג כפתור לצפייה ישירה ביוטיוב.',
    steps: [
      {
        marker: 'yt-load-api',
        title: 'טעינת הסקריפט של יוטיוב',
        note: 'ה-API של הנגן הוא קובץ JavaScript של יוטיוב. יוצרים תגית <script> ומוסיפים אותה לדף. יוטיוב קורא לפונקציה onYouTubeIframeAPIReady כשהסקריפט מוכן, ואנחנו עוטפים את זה ב-Promise. המשתנה apiPromise נמצא מחוץ לקומפוננטה, כך שהסקריפט נטען רק פעם אחת.',
      },
      {
        marker: 'yt-state',
        title: 'useRef ו-State',
        note: 'useRef נותן גישה לאלמנט אמיתי ב-DOM (ה-div שבו יופיע הנגן). שלא כמו State, שינוי של ref לא גורם לציור מחדש. index אומר איזה סרטון ברשימה מנסים עכשיו. אם index עבר את סוף הרשימה, כל הסרטונים נכשלו.',
      },
      {
        marker: 'yt-effect',
        title: 'יצירת הנגן וטיפול בשגיאה',
        note: 'new YT.Player יוצר את הנגן. כשהסרטון חסום יוטיוב מפעיל את onError, ואנחנו מקדמים את index ב-1. בגלל ש-currentKey השתנה, האפקט רץ שוב עם הסרטון הבא. פונקציית הניקוי הורסת את הנגן הקודם (destroy) ומרוקנת את ה-div. המשתנה cancelled מונע יצירה של נגן אם החלון נסגר לפני שהסקריפט נטען.',
      },
      {
        marker: 'yt-fallback',
        title: 'כשאין ברירה: קישור ליוטיוב',
        note: 'אם כל הסרטונים חסומים, הקומפוננטה מחזירה הודעה וכפתור במקום הנגן. זה Early Return: return מוקדם שעוצר את המשך הפונקציה.',
      },
    ],
  },
}
