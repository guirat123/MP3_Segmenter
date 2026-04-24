import { useEffect, useMemo, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";
import RegionsPlugin from "wavesurfer.js/dist/plugins/regions.esm.js";
import { formatSeconds } from "../utils/time";

function WaveformRangeSelector({ file, start, end, onRangeChange, onDurationReady }) {
  const waveformRef = useRef(null);
  const waveSurferRef = useRef(null);
  const regionRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [zoom, setZoom] = useState(0);
  const [playingSelection, setPlayingSelection] = useState(false);

  const selectedDuration = useMemo(
    () => Math.max(0, Number.isFinite(end - start) ? end - start : 0),
    [end, start]
  );

  useEffect(() => {
    if (!file || !waveformRef.current) return undefined;
    setIsReady(false);
    setPlayingSelection(false);

    const url = URL.createObjectURL(file);
    const regions = RegionsPlugin.create();
    const ws = WaveSurfer.create({
      container: waveformRef.current,
      url,
      waveColor: "#7dd3fc",
      progressColor: "#38bdf8",
      cursorColor: "#8b5cf6",
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      height: 120,
      minPxPerSec: 40,
      dragToSeek: true,
      plugins: [regions]
    });

    waveSurferRef.current = ws;

    ws.on("ready", () => {
      const totalDuration = ws.getDuration();
      setDuration(totalDuration);
      onDurationReady(totalDuration);
      setIsReady(true);

      const initialStart = Math.max(0, Math.min(start, totalDuration - 0.1));
      const initialEnd = Math.max(initialStart + 0.1, Math.min(end, totalDuration));
      regionRef.current = regions.addRegion({
        start: initialStart,
        end: initialEnd,
        drag: true,
        resize: true,
        color: "rgba(76, 29, 149, 0.35)"
      });
      onRangeChange(initialStart, initialEnd);
    });

    ws.on("decode", () => {
      ws.zoom(zoom);
    });

    regions.on("region-updated", (region) => {
      onRangeChange(region.start, region.end);
    });

    const keyHandler = (event) => {
      if (event.code === "Space") {
        event.preventDefault();
        ws.playPause();
      }
      if (event.code === "KeyL" && regionRef.current) {
        event.preventDefault();
        ws.play(regionRef.current.start, regionRef.current.end);
        setPlayingSelection(true);
      }
    };
    window.addEventListener("keydown", keyHandler);

    ws.on("finish", () => setPlayingSelection(false));

    return () => {
      window.removeEventListener("keydown", keyHandler);
      ws.destroy();
      waveSurferRef.current = null;
      regionRef.current = null;
      URL.revokeObjectURL(url);
    };
  }, [file, onDurationReady, onRangeChange, zoom]);

  useEffect(() => {
    const region = regionRef.current;
    if (!region || !duration) return;
    const nextStart = Math.max(0, Math.min(start, duration - 0.1));
    const nextEnd = Math.max(nextStart + 0.1, Math.min(end, duration));
    if (Math.abs(region.start - nextStart) > 0.02 || Math.abs(region.end - nextEnd) > 0.02) {
      region.setOptions({ start: nextStart, end: nextEnd });
    }
  }, [duration, end, start]);

  if (!file) return null;

  return (
    <div className="card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">Interactive Waveform</h3>
          <p className="text-xs text-slate-400">Drag the highlighted region to select your segment</p>
        </div>
        <div className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-300">
          Selected: {formatSeconds(start)} - {formatSeconds(end)} ({selectedDuration.toFixed(2)}s)
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-950/80 p-2">
        <div ref={waveformRef} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-xs text-slate-300">
          Zoom
          <input
            type="range"
            min="0"
            max="180"
            value={zoom}
            onChange={(event) => {
              const value = Number(event.target.value);
              setZoom(value);
              waveSurferRef.current?.zoom(value);
            }}
            className="accent-violet-500"
          />
        </label>
        <button
          type="button"
          onClick={() => {
            if (!regionRef.current || !waveSurferRef.current) return;
            waveSurferRef.current.play(regionRef.current.start, regionRef.current.end);
            setPlayingSelection(true);
          }}
          disabled={!isReady}
          className="rounded-lg border border-violet-500/50 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-200 transition hover:bg-violet-500/20 disabled:opacity-40"
        >
          {playingSelection ? "Playing Selection..." : "Loop Selection"}
        </button>
        <p className="text-xs text-slate-500">Shortcuts: Space (play/pause), L (play selection)</p>
      </div>
    </div>
  );
}

export default WaveformRangeSelector;
