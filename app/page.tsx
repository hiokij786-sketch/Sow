"use client";

import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090b10]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-5">
          <a href="#" className="flex items-center gap-2.5" aria-label="Sow home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-400 text-lg font-black text-white">S</span>
            <span className="text-xl font-bold tracking-tight">sow<span className="text-emerald-400">.</span></span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#about" className="transition hover:text-white">About</a>
          </nav>
        </div>
      </header>

      <section className="relative flex min-h-[68vh] items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="hero-glow pointer-events-none absolute left-1/2 top-0 h-96 w-[700px] -translate-x-1/2 rounded-full blur-[130px]" />
        <div className="relative mx-auto max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-200">
            <Sparkles size={14} /> A fresh start for Sow
          </div>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-.045em] md:text-7xl">
            Your images.<br /><span className="gradient-text">Handled beautifully.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-400 md:text-lg">
            We’re rebuilding the toolkit one tool at a time, with a focus on quality, reliability, and a better experience.
          </p>
          <div className="mt-9 inline-flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-5 py-3.5 text-sm font-medium text-emerald-200">
            <Zap size={16} /> New tools are coming soon
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-3 text-xs text-zinc-500">
            <span><ShieldCheck className="mr-1 inline text-emerald-400" size={14} /> Privacy-focused</span>
            <span><ShieldCheck className="mr-1 inline text-emerald-400" size={14} /> Built for the browser</span>
            <span><Sparkles className="mr-1 inline text-emerald-400" size={14} /> Quality over quantity</span>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-white/[.02] px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2 text-emerald-300"><Zap size={18} /> Thoughtful by design</div>
            <h2 className="font-semibold">One tool at a time.</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-500">Each tool will be added after its workflow and output have been carefully checked.</p>
          </div>
          <div>
            <div className="mb-3 flex items-center gap-2 text-emerald-300"><ShieldCheck size={18} /> Privacy first</div>
            <h2 className="font-semibold">Your files stay yours.</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-500">Sow is being designed around local, browser-based image processing wherever possible.</p>
          </div>
          <div>
            <div className="mb-3 flex items-center gap-2 text-emerald-300"><ArrowRight size={18} /> Built with care</div>
            <h2 className="font-semibold">A cleaner experience.</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-500">We’re starting with a clean foundation instead of keeping tools that aren’t ready.</p>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-zinc-600 sm:flex-row">
        <a href="#" className="text-lg font-bold text-zinc-300">sow<span className="text-emerald-400">.</span></a>
        <span>© {new Date().getFullYear()} Sow. Made for the web.</span>
        <span>Rebuilding with care.</span>
      </footer>
    </main>
  );
}
