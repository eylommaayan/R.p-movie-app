export default function DemoBanner() {
  return (
    // @learn:start demo-banner
    <div className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
      מצב הדגמה: מוצגים סרטים לדוגמה. כדי לראות את הסרטים שבאמת בקולנוע, צרו קובץ
      <code dir="ltr" className="mx-1 rounded bg-black/30 px-1.5">.env</code>
      עם מפתח TMDB (הסבר ב-README).
    </div>
    // @learn:end demo-banner
  )
}
