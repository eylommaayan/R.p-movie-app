# קולנוע עכשיו: אפליקציית סרטים לימודית ב-React

אפליקציה שמציגה את הסרטים שמוקרנים עכשיו בבתי הקולנוע, מאפשרת לחפש סרטים ולצפות בפרטים על כל סרט (תקציר, ז׳אנרים, שחקנים וטריילר).
הנתונים מגיעים מ-[TMDB](https://www.themoviedb.org/).

<img width="1202" height="679" alt="image" src="https://github.com/user-attachments/assets/2e202cfc-4f9f-4ca9-80e8-6a5e66208c0b" />

<img width="1222" height="653" alt="image" src="https://github.com/user-attachments/assets/5d912426-08fe-4f90-bfa8-013047c2451d" />

<img width="1213" height="626" alt="image" src="https://github.com/user-attachments/assets/ed734b68-fd49-49f3-872f-555244e87800" />
<img width="1203" height="678" alt="image" src="https://github.com/user-attachments/assets/daef5a93-ec44-4c44-97ca-3f195928f1e6" />

## 🎓 מצב לימוד

זה פרויקט לימודי. כשמצב הלימוד פעיל (הכפתור בפינת המסך), כל רכיב באפליקציה מוקף במסגרת מקווקוות ומקבל כפתור `</>`.
לחיצה על הכפתור פותחת פאנל עם:

- **שורות הקוד האמיתיות** שאחראיות לרכיב, עם שם הקובץ ומספרי השורות (ובזמן פיתוח גם קישור לפתיחה ישירה ב-VS Code)
- **הסבר בעברית**, שלב אחר שלב, על מה כל קטע קוד עושה
- רשימת **מושגים** (useState, props, useEffect...) ומעבר לכל שאר השיעורים

כדאי להתחיל מהכפתור "מאיפה הכל מתחיל?".

### איך זה עובד מאחורי הקלעים

בקוד יש הערות סימון:

```jsx
{/* @learn:start search-input */}
<input value={value} onChange={...} />
{/* @learn:end search-input */}
```

הקובץ [src/learn/sourceIndex.js](src/learn/sourceIndex.js) טוען את קובצי הקוד כטקסט (`import.meta.glob` עם `?raw`) ושולף את השורות שבין הסימונים.
ההסברים עצמם כתובים ב-[src/learn/lessons.js](src/learn/lessons.js).
לכן כשמשנים את הקוד, הפאנל מציג אוטומטית את הגרסה החדשה ואת מספרי השורות המעודכנים.

**הוספת שיעור חדש:**
1. עוטפים את הקוד בהערות `@learn:start <שם>` ו-`@learn:end <שם>`
2. מוסיפים שיעור ל-`lessons.js` עם `steps` שמפנים לשם הזה
3. עוטפים את הרכיב ב-JSX עם `<Explain lesson="<מזהה השיעור>">`

## 🛠️ טכנולוגיות

- React 19 (useState, useEffect, Context, Custom Hooks)
- Vite
- Tailwind CSS v4
- TMDB API

## 🚀 התקנה והרצה

```bash
git clone https://github.com/eylommaayan/react-movie-app.git
cd react-movie-app
npm install
npm run dev
```

### מפתח API (לא חובה)

בלי מפתח האפליקציה רצה ב**מצב הדגמה** עם סרטים לדוגמה (בדויים).
כדי לראות את הסרטים שבאמת בקולנוע:

1. נרשמים בחינם ל-[TMDB](https://www.themoviedb.org/signup)
2. מקבלים מפתח בעמוד [API Settings](https://www.themoviedb.org/settings/api) (השדה "API Key")
3. מעתיקים את `.env.example` לקובץ חדש בשם `.env` וממלאים:
   ```
   VITE_TMDB_API_KEY=המפתח_שלכם
   ```
4. מפעילים מחדש את `npm run dev`

## 📁 מבנה הפרויקט

```
src/
├── main.jsx              נקודת הכניסה: מחבר את React לדף
├── App.jsx               הקומפוננטה הראשית: State, משיכת נתונים ומבנה הדף
├── api/tmdb.js           כל הקריאות לשרת TMDB
├── hooks/useDebounce.js  Hook שמשהה את החיפוש עד שמפסיקים להקליד
├── components/           רכיבי התצוגה (כותרת, חיפוש, רשת, כרטיס, חלון פרטים)
├── data/demoMovies.js    נתונים לדוגמה למצב הדגמה
└── learn/                מערכת מצב הלימוד (פאנל, הסברים, שליפת קוד)
```

---

This product uses the TMDB API but is not endorsed or certified by TMDB.
