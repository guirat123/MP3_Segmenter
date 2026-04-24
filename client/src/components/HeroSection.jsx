function HeroSection({ onUploadClick, onTryDemo }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#111827] to-[#1a1333] p-8 shadow-2xl shadow-black/30">
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-sky-400/10 blur-3xl" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div className="space-y-4">
          <p className="inline-block rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            Premium MP3 Editor Experience
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Cut Audio with Precision - Instantly
          </h2>
          <p className="max-w-xl text-slate-300 md:text-lg">
            Upload your MP3, select your segment visually, and download in seconds.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onUploadClick}
              className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-violet-500"
            >
              Upload MP3
            </button>
            <button
              onClick={onTryDemo}
              className="rounded-xl border border-slate-600 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-100 transition duration-200 hover:border-violet-500 hover:text-white"
            >
              Try Demo
            </button>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
            <span>Animated Wave Preview</span>
            <span>Live</span>
          </div>
          <div className="flex h-28 items-end justify-between gap-1">
            {Array.from({ length: 42 }).map((_, idx) => (
              <span
                key={idx}
                className="w-1 rounded-t-full bg-gradient-to-t from-sky-400 to-violet-500"
                style={{
                  height: `${16 + ((idx * 37) % 72)}%`,
                  animation: `pulse 1.8s ease-in-out ${idx * 0.03}s infinite alternate`
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
