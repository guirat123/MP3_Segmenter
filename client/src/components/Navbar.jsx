import { FiMoon, FiSun } from "react-icons/fi";

const navItems = ["Home", "Extractor", "History", "About"];

function Navbar({ activePage, onNavigate, darkMode, onToggleDarkMode }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-[#0b1220]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <button
          onClick={() => onNavigate("Home")}
          className="group flex flex-col items-center rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-3 transition hover:border-violet-500/70"
        >
          <img src="/logo.png" alt="MP3 Segmenter logo" className="h-14 w-auto" />
          <span className="mt-1 text-sm font-semibold text-slate-100 group-hover:text-white">
            MP3 Segmenter
          </span>
        </button>
        <nav className="hidden gap-2 md:flex">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => onNavigate(item)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                activePage === item
                  ? "bg-violet-600 text-white shadow-[0_0_30px_rgba(124,58,237,0.35)]"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        <button
          onClick={onToggleDarkMode}
          className="rounded-full border border-slate-600 p-2 text-slate-200 transition hover:border-violet-500 hover:bg-slate-800"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>
      </div>
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3 md:hidden">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => onNavigate(item)}
            className={`rounded-lg px-3 py-1.5 text-xs transition ${
              activePage === item
                ? "bg-brand-600 text-white"
                : "bg-slate-800 text-slate-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
