import { useRef } from "react";
import { FiUploadCloud } from "react-icons/fi";

function FileDropzone({ file, onFileSelected }) {
  const fileInputRef = useRef(null);

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) onFileSelected(droppedFile);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(event) => event.preventDefault()}
      className="rounded-2xl border-2 border-dashed border-slate-600 bg-slate-800/40 p-8 text-center transition hover:border-brand-500"
    >
      <FiUploadCloud className="mx-auto mb-3 text-4xl text-brand-500" />
      <p className="mb-2 text-slate-200">Drag and drop your MP3 file here</p>
      <p className="mb-4 text-xs text-slate-400">or use the file picker</p>
      <button
        onClick={() => fileInputRef.current?.click()}
        className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-500"
      >
        Choose MP3
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".mp3,audio/mpeg"
        onChange={(event) => {
          onFileSelected(event.target.files?.[0]);
          event.target.value = "";
        }}
        className="hidden"
      />
      {file && <p className="mt-4 text-sm text-emerald-400">Selected: {file.name}</p>}
    </div>
  );
}

export default FileDropzone;
