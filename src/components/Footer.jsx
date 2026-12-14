import Explain from '../learn/Explain.jsx'

// @learn:start footer-links
const links = [
  { label: 'מדריך React של More-Ways', href: 'https://react.more-ways.co.il' },
  { label: 'כל חוגי התכנות', href: 'https://www.more-ways.co.il/programming' },
]
// @learn:end footer-links

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-slate-900/60">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Explain lesson="footer">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-lg font-bold">
                פרויקט סיום בקורס React של <span dir="ltr" className="text-red-500">More-Ways</span>
              </p>
              <p className="mt-1 text-sm text-slate-400">
                בונים ממשקים חיים עם React. רוצים לבנות אפליקציה כזאת בעצמכם?
              </p>
            </div>

            {/* @learn:start footer-map */}
            <nav className="flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-red-500 hover:text-red-400"
                >
                  {link.label} ↗
                </a>
              ))}
            </nav>
            {/* @learn:end footer-map */}
          </div>
        </Explain>
      </div>

      <div className="space-y-1 border-t border-white/5 py-4 text-center text-xs text-slate-500">
        <p>נתוני הסרטים באדיבות TMDB</p>
        <p dir="ltr">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
      </div>
    </footer>
  )
}
