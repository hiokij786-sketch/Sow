"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, CheckCircle2, FileImage, ImagePlus, Loader2, ShieldCheck, Sparkles, Upload, X } from "lucide-react";

type Format = "image/webp" | "image/jpeg" | "image/png";

function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [format, setFormat] = useState<Format>("image/webp");
  const [quality, setQuality] = useState(78);
  const [maxWidth, setMaxWidth] = useState("2000");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Blob | null>(null);
  const [resultUrl, setResultUrl] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
  }, [preview, resultUrl]);

  async function chooseFile(next: File | undefined) {
    if (!next || busy) return;
    setError("");
    setNotice("");
    setResult(null);
    setResultUrl("");

    if (next.size === 0) {
      setError("This file is empty. Please choose another image.");
      return;
    }
    if (next.size > 30 * 1024 * 1024) {
      setError("This image is larger than 30 MB. Please choose a smaller file.");
      return;
    }

    setBusy(true);
    let selectedFile = next;
    try {
      // Some phones provide HEIC/HEIF files with a blank or generic MIME type.
      // Inspect the ISO-BMFF file signature instead of relying on the filename.
      const header = new Uint8Array(await next.slice(0, 64).arrayBuffer());
      const signature = String.fromCharCode(...header);
      const isHeifContainer = signature.slice(4, 8) === "ftyp";
      const brands = signature.slice(8);
      const hasHeifBrand = /heic|heix|hevc|hevx|heim|heis|mif1|msf1/i.test(brands);
      const lowerName = next.name.toLowerCase();
      const lowerType = next.type.toLowerCase();
      const isHeic = lowerName.endsWith(".heic") || lowerName.endsWith(".heif") ||
        lowerType.includes("heic") || lowerType.includes("heif") ||
        (isHeifContainer && hasHeifBrand);

      if (!next.type.startsWith("image/") && !isHeic && next.type !== "") {
        throw new Error("Please choose an image file (JPG, PNG, WebP, GIF, HEIC or HEIF).");
      }

      if (isHeic) {
        const heicModule = await import("heic2any");
        const converted = await heicModule.default({ blob: next, toType: "image/jpeg", quality: 0.94 });
        const jpegBlob = Array.isArray(converted) ? converted[0] : converted;
        if (!jpegBlob || !jpegBlob.size) throw new Error("HEIC conversion returned an empty image.");
        const baseName = next.name.replace(/\.[^.]+$/, "") || "sow-image";
        selectedFile = new File([jpegBlob], baseName + ".jpg", { type: "image/jpeg", lastModified: Date.now() });
        setNotice("HEIC/HEIF photo converted to JPG and is ready to compress.");
      }

      // Validate that the browser can actually decode the selected/converted file
      // before displaying it as a successful upload.
      if (typeof createImageBitmap === "function") {
        const bitmap = await createImageBitmap(selectedFile);
        bitmap.close();
      } else {
        await new Promise<void>((resolve, reject) => {
          const testUrl = URL.createObjectURL(selectedFile);
          const image = new Image();
          image.onload = () => { URL.revokeObjectURL(testUrl); resolve(); };
          image.onerror = () => { URL.revokeObjectURL(testUrl); reject(new Error("Your browser cannot read this image. Try exporting it as JPG or PNG.")); };
          image.src = testUrl;
        });
      }

      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setDimensions("");
    } catch (e) {
      setFile(null);
      setPreview("");
      setError(e instanceof Error ? e.message : "This image could not be opened. Please try a JPG, PNG or WebP copy.");
    } finally {
      setBusy(false);
    }
  }

  async function compress() {
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    setResult(null);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setResultUrl("");

    let bitmap: ImageBitmap | null = null;
    let fallbackImage: HTMLImageElement | null = null;

    try {
      let source: CanvasImageSource;
      let originalWidth = 0;
      let originalHeight = 0;

      // Prefer ImageBitmap, but fall back to the browser's standard Image loader.
      try {
        if (typeof createImageBitmap !== "function") throw new Error("ImageBitmap is unavailable");
        bitmap = await createImageBitmap(file);
        source = bitmap;
        originalWidth = bitmap.width;
        originalHeight = bitmap.height;
      } catch {
        fallbackImage = await new Promise<HTMLImageElement>((resolve, reject) => {
          const image = new Image();
          const objectUrl = URL.createObjectURL(file);
          image.onload = () => {
            URL.revokeObjectURL(objectUrl);
            resolve(image);
          };
          image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error("This image format is not supported by your browser, or the file may be damaged. Try saving it as JPG, PNG, or WebP and upload it again."));
          };
          image.src = objectUrl;
        });
        source = fallbackImage;
        originalWidth = fallbackImage.naturalWidth;
        originalHeight = fallbackImage.naturalHeight;
      }

      if (!originalWidth || !originalHeight || originalWidth * originalHeight > 100_000_000) {
        throw new Error("This image is too large to process safely in your browser (maximum 100 megapixels).");
      }

      const requestedWidth = maxWidth.trim() ? Number(maxWidth) : originalWidth;
      if (!Number.isFinite(requestedWidth) || requestedWidth < 1 || requestedWidth > 12000) {
        throw new Error("Maximum width must be between 1 and 12,000 pixels.");
      }

      const scale = Math.min(1, requestedWidth / originalWidth);
      const width = Math.max(1, Math.round(originalWidth * scale));
      const height = Math.max(1, Math.round(originalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Your browser could not start the image processor. Try another browser.");

      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(source, 0, 0, width, height);

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (value) => value ? resolve(value) : reject(new Error("The browser could not create the compressed image. Try a different output format.")),
          format,
          format === "image/png" ? undefined : quality / 100
        );
      });

      if (!blob.size) throw new Error("The compressed image is empty. Please try again.");

      setResult(blob);
      setResultUrl(URL.createObjectURL(blob));
      setDimensions(width + " × " + height);

      const actualFormat = blob.type || "image/png";
      const saved = file.size - blob.size;
      const formatNote = actualFormat !== format
        ? " Your browser exported " + actualFormat.replace("image/", "").toUpperCase() + " instead of the selected format."
        : "";
      setNotice(
        (saved > 0
          ? "Done! Your image is " + formatBytes(saved) + " smaller (" + Math.round((saved / file.size) * 100) + "% saved)."
          : "Done! This format did not reduce the file size. Try WebP or a lower quality setting.") + formatNote
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Image compression failed. Please try another image.");
    } finally {
      bitmap?.close();
      fallbackImage = null;
      setBusy(false);
    }
  }

  function download() {
    if (!resultUrl || !result) return;
    const actualType = result.type || format;
    const extension = actualType === "image/jpeg" ? "jpg" : actualType === "image/png" ? "png" : "webp";
    const a = document.createElement("a");
    a.href = resultUrl;
    a.download = (file?.name.replace(/\.[^.]+$/, "") || "sow-image") + "-compressed." + extension;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function reset() {
    setFile(null);
    setPreview("");
    setResult(null);
    setResultUrl("");
    setDimensions("");
    setError("");
    setNotice("");
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <main className="min-h-screen bg-[#090b10] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090b10]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2.5" aria-label="Sow home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-400 text-lg font-black">S</span>
            <span className="text-xl font-bold tracking-tight">sow<span className="text-emerald-400">.</span></span>
          </a>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-200">Image tools</span>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-2 text-xs font-medium text-emerald-200">
            <Sparkles size={14} /> Free browser-based tool
          </div>
          <h1 className="text-4xl font-semibold tracking-[-.045em] sm:text-6xl">Image <span className="gradient-text">Compressor.</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">Reduce image file size while keeping the quality you need. Your image is processed on your device and never uploaded.</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 lg:grid-cols-[1.05fr_.95fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[.035] p-4 shadow-2xl shadow-black/20 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">1. Choose an image</h2>
              {file && <button onClick={reset} className="inline-flex items-center gap-1 text-xs text-zinc-400 transition hover:text-white"><X size={14}/> Remove</button>}
            </div>
            {!file ? (
              <button onClick={() => inputRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); chooseFile(e.dataTransfer.files?.[0]); }} className="flex min-h-[270px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-400/30 bg-emerald-400/[.035] px-5 text-center transition hover:border-emerald-300/60 hover:bg-emerald-400/[.07]">
                <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-400/10 text-emerald-300"><ImagePlus size={26}/></span>
                <span className="font-medium">Drop your image here</span>
                <span className="mt-2 text-sm text-zinc-500">or tap to browse files</span>
                <span className="mt-5 text-xs text-zinc-600">JPG, PNG, WebP, GIF and other browser-supported images · Max 30 MB</span>
              </button>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                <div className="flex min-h-[230px] items-center justify-center bg-[linear-gradient(45deg,#171a20_25%,transparent_25%),linear-gradient(-45deg,#171a20_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#171a20_75%),linear-gradient(-45deg,transparent_75%,#171a20_75%)] bg-[length:24px_24px] bg-[position:0_0,0_12px,12px_-12px,-12px_0] p-3">
                  <img src={preview} alt="Selected image preview" className="max-h-[320px] max-w-full object-contain"/>
                </div>
                <div className="flex items-center gap-3 border-t border-white/10 p-3">
                  <FileImage className="shrink-0 text-emerald-300" size={20}/>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-zinc-500">{formatBytes(file.size)}{dimensions ? " · Output " + dimensions + " px" : ""}</p>
                  </div>
                  <CheckCircle2 className="shrink-0 text-emerald-400" size={18}/>
                </div>
              </div>
            )}
            <input ref={inputRef} type="file" accept="image/*,.heic,.heif" className="hidden" onChange={(e) => { chooseFile(e.target.files?.[0]); e.currentTarget.value = ""; }}/>
            <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500"><ShieldCheck size={15} className="text-emerald-400"/> Files stay on your device. No upload or account required.</div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[.035] p-4 sm:p-6">
            <h2 className="mb-5 font-semibold">2. Compression settings</h2>
            <label className="mb-2 block text-sm text-zinc-300">Output format</label>
            <div className="grid grid-cols-3 gap-2">
              {(["image/webp", "image/jpeg", "image/png"] as Format[]).map((value) => (
                <button key={value} onClick={() => { setFormat(value); setResult(null); setResultUrl(""); }} className={"rounded-xl border px-2 py-3 text-sm font-medium transition " + (format === value ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200" : "border-white/10 bg-black/10 text-zinc-400 hover:border-white/20")}>{value === "image/webp" ? "WebP" : value === "image/jpeg" ? "JPG" : "PNG"}</button>
              ))}
            </div>
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between"><label className="text-sm text-zinc-300">Image quality</label><span className="text-sm font-semibold tabular-nums text-emerald-300">{quality}%</span></div>
              <input type="range" min="10" max="100" step="1" value={quality} onChange={(e) => { setQuality(Number(e.target.value)); setResult(null); setResultUrl(""); }} disabled={format === "image/png"} className="w-full accent-emerald-400 disabled:opacity-40"/>
              <div className="mt-1 flex justify-between text-[11px] text-zinc-600"><span>Smaller file</span><span>Higher quality</span></div>
              {format === "image/png" && <p className="mt-2 text-xs text-zinc-500">PNG is lossless; the quality slider does not apply.</p>}
            </div>
            <div className="mt-6">
              <label htmlFor="maxWidth" className="mb-2 block text-sm text-zinc-300">Maximum width (pixels)</label>
              <input id="maxWidth" inputMode="numeric" value={maxWidth} onChange={(e) => { setMaxWidth(e.target.value); setResult(null); setResultUrl(""); }} placeholder="2000" className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-emerald-400/50"/>
              <p className="mt-2 text-xs text-zinc-500">Aspect ratio is preserved. Leave blank to keep original dimensions.</p>
            </div>
            <button onClick={compress} disabled={!file || busy} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
              {busy ? <><Loader2 size={17} className="animate-spin"/> Compressing image…</> : <><Sparkles size={17}/> Compress image</>}
            </button>
          </div>
        </div>

        {(error || notice) && <div role="status" className={"mx-auto mt-5 max-w-4xl rounded-2xl border p-4 text-sm " + (error ? "border-red-400/20 bg-red-400/[.07] text-red-200" : "border-emerald-400/20 bg-emerald-400/[.07] text-emerald-200")}>{error || notice}</div>}

        {result && resultUrl && file && (
          <section className="mx-auto mt-6 max-w-4xl rounded-3xl border border-emerald-400/25 bg-emerald-400/[.045] p-4 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div><div className="flex items-center gap-2 text-sm font-semibold text-emerald-200"><CheckCircle2 size={17}/> Your compressed image is ready</div><p className="mt-1 text-xs text-zinc-500">Preview and download your new file.</p></div>
              <button onClick={download} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#06110c] transition hover:bg-emerald-400"><ArrowDownToLine size={17}/> Download image</button>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4"><p className="text-xs text-zinc-500">Original size</p><p className="mt-1 text-xl font-semibold tabular-nums">{formatBytes(file.size)}</p></div>
              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[.06] p-4"><p className="text-xs text-emerald-200/70">Compressed size</p><p className="mt-1 text-xl font-semibold tabular-nums text-emerald-200">{formatBytes(result.size)}</p></div>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black/20 p-3"><img src={resultUrl} alt="Compressed image preview" className="mx-auto max-h-[300px] max-w-full object-contain"/></div>
          </section>
        )}

        <div className="mx-auto mt-12 max-w-4xl border-t border-white/10 pt-7 text-center">
          <p className="text-sm font-medium text-zinc-300">Simple. Private. No sign-up.</p>
          <p className="mt-2 text-xs leading-5 text-zinc-600">Compression runs locally in your browser. Animated GIFs may be exported as a still image depending on browser support.</p>
        </div>
      </section>
      <footer className="border-t border-white/10 px-5 py-6 text-center text-xs text-zinc-600">© {new Date().getFullYear()} Sow. Made for the web.</footer>
    </main>
  );
}
