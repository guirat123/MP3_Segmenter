function AudioPreview({ audioUrl, title, duration }) {
  if (!audioUrl) return null;

  return (
    <div className="card">
      <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
      <audio controls className="w-full">
        <source src={audioUrl} type="audio/mpeg" />
      </audio>
      {typeof duration === "number" && (
        <p className="mt-2 text-xs text-slate-400">Duration: {duration.toFixed(2)}s</p>
      )}
      <div className="mt-4 h-1 rounded-full bg-gradient-to-r from-violet-500 via-sky-400 to-emerald-400" />
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>Instant playback</span>
        <span>SaaS Audio Engine</span>
      </div>
    </div>
  );
}

export default AudioPreview;
