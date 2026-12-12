'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Download, ImagePlus, ShieldCheck, RotateCcw, UploadCloud } from 'lucide-react';
import { getTool } from '@/lib/tools';

export default function ToolWorkspace() {
  const params = useParams<{slug:string}>();
  const tool = getTool(params.slug);
  const inputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fileName, setFileName] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageSize, setImageSize] = useState<{width:number;height:number;bytes:number}|null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadFile = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Please choose a valid image file.'); return; }
    setError('');
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setFileName(file.name.replace(/\.[^.]+$/, '') || 'sow-image');
    setImageSize({width:0,height:0,bytes:file.size});
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img,0,0);
      setImageSize({width:img.naturalWidth,height:img.naturalHeight,bytes:file.size});
    };
    img.onerror = () => setError('This image could not be opened.');
    img.src = url;
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageUrl) return;
    setBusy(true);
    canvas.toBlob((blob) => {
      if (!blob) { setError('Could not export this image.'); setBusy(false); return; }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName + '-sow.png';
      a.click();
      URL.revokeObjectURL(url);
      setBusy(false);
    },'image/png');
  };

  if (!tool) return <main className="min-h-screen bg-slate-50 p-8 text-slate-900"><Link href="/" className="text-indigo-600">← Back to Sow</Link><h1 className="mt-10 text-3xl font-semibold">Tool not found</h1></main>;

  return <main className="min-h-screen bg-[#f8fafc] text-slate-900">
    <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5"><Link href="/" className="flex items-center gap-2 text-sm font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">s.</span>sow.</Link><Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600"><ArrowLeft size={15}/> All tools</Link></div></header>
    <div className="mx-auto max-w-6xl px-5 py-9">
      <div className="mb-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-indigo-600">{tool.category}</p><h1 className="text-3xl font-semibold tracking-tight">{tool.name}</h1><p className="mt-2 text-sm text-slate-500">{tool.description}</p></div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="text-sm font-semibold">Workspace</h2><p className="mt-1 text-[11px] text-slate-400">Preview your image locally</p></div><span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600"><ShieldCheck size={13}/> Private processing</span></div>
          {!imageUrl ? <button onClick={() => inputRef.current?.click()} className="m-5 flex min-h-[340px] w-[calc(100%-40px)] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-6 text-center transition hover:border-indigo-300 hover:bg-indigo-50/40"><span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-indigo-100 text-indigo-600"><UploadCloud size={25}/></span><span className="text-sm font-semibold">Drop your image here</span><span className="mt-1 text-xs text-slate-400">or browse files from your device</span><span className="mt-5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white">Choose image</span><span className="mt-4 text-[10px] text-slate-400">PNG, JPG, WebP and other browser-supported formats</span></button> : <div className="p-5"><div className="flex min-h-[340px] items-center justify-center overflow-auto rounded-xl bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] [background-position:0_0,0_10px,10px_-10px,-10px_0px] [background-size:20px_20px]"><canvas ref={canvasRef} className="h-auto max-h-[520px] max-w-full object-contain shadow-md"/></div><div className="mt-4 flex flex-wrap items-center justify-between gap-3"><div><p className="max-w-[220px] truncate text-xs font-semibold">{fileName}</p>{imageSize && <p className="mt-1 text-[10px] text-slate-400">{imageSize.width} × {imageSize.height} px · {(imageSize.bytes/1024).toFixed(1)} KB</p>}</div><button onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><ImagePlus size={14}/> Replace image</button></div></div>}
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])}/>
          {error && <p className="px-5 pb-4 text-xs text-rose-600">{error}</p>}
        </section>
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-sm font-semibold">Export</h2><p className="mt-1 text-xs leading-5 text-slate-500">Your image stays on this device. Export the current preview as a PNG file.</p><div className="my-5 rounded-xl bg-slate-50 p-4"><p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Output format</p><p className="mt-1 text-sm font-semibold">PNG image</p></div><button disabled={!imageUrl || busy} onClick={download} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"><Download size={15}/>{busy ? 'Preparing...' : 'Download image'}</button><button onClick={() => {setImageUrl('');setFileName('');setImageSize(null);setError('');if(inputRef.current) inputRef.current.value='';}} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold text-slate-500 hover:bg-slate-50"><RotateCcw size={14}/> Reset workspace</button><div className="mt-5 border-t border-slate-100 pt-4"><p className="flex items-center gap-2 text-[11px] font-semibold text-emerald-600"><ShieldCheck size={14}/> Files never leave your browser</p></div></aside>
      </div>
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-sm font-semibold">How to use {tool.name}</h2><ol className="mt-4 grid gap-3 text-xs text-slate-500 sm:grid-cols-3"><li><b className="mb-1 block text-slate-800">01 · Upload</b>Choose an image from your device.</li><li><b className="mb-1 block text-slate-800">02 · Preview</b>Check your image in the workspace.</li><li><b className="mb-1 block text-slate-800">03 · Export</b>Download your processed file.</li></ol><p className="mt-5 rounded-lg bg-amber-50 p-3 text-[11px] leading-5 text-amber-800">This is the shared workspace foundation. Tool-specific controls and processing are being added individually; this page currently exports the uploaded image as PNG and does not yet perform every tool's advertised transformation.</p></section>
    </div>
  </main>;
}
