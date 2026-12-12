'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Sparkles, ShieldCheck, Heart, ArrowUpRight, Sun, Moon, Menu, X, Image as ImageIcon, WandSparkles, Zap, ChevronRight, Command } from 'lucide-react';
import { categories, tools } from '@/lib/tools';
import AdSlot from '@/components/ad-slot';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All tools');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  useEffect(() => { try { const saved = localStorage.getItem('sow-favorites'); if (saved) setFavorites(JSON.parse(saved)); } catch {} finally { setFavoritesReady(true); } }, []);
  useEffect(() => { if (favoritesReady) localStorage.setItem('sow-favorites', JSON.stringify(favorites)); }, [favorites, favoritesReady]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [dark, setDark] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => tools.filter((tool) => {
    const matchesQuery = (tool.name + ' ' + tool.description).toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'All tools' || tool.category === category;
    const matchesFavorite = !onlyFavorites || favorites.includes(tool.slug);
    return matchesQuery && matchesCategory && matchesFavorite;
  }), [query, category, onlyFavorites, favorites]);

  const toggleFavorite = (slug: string) => setFavorites((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]);

  return (
    <main className={dark ? 'dark min-h-screen bg-[#090d18] text-slate-100' : 'min-h-screen bg-[#f8fafc] text-slate-900'}>
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#0b1020]/90">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"><ImageIcon size={19}/></span>
            <span className="text-[21px] font-bold tracking-[-1px]">sow<span className="text-indigo-600">.</span></span>
          </Link>
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-slate-500 md:flex dark:text-slate-300">
            <a href="#tools" className="transition hover:text-indigo-600">Explore tools</a>
            <a href="#why-sow" className="transition hover:text-indigo-600">Why Sow</a>
            <a href="/about" className="transition hover:text-indigo-600">About</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setDark(!dark)} aria-label="Toggle theme" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 md:hidden dark:border-white/10">{mobileMenu ? <X size={18}/> : <Menu size={18}/>}</button>
            <a href="#tools" className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-indigo-600 sm:inline-flex dark:bg-indigo-600 dark:hover:bg-indigo-500">Explore tools <ArrowUpRight size={15} className="ml-1"/></a>
          </div>
        </div>
        {mobileMenu && <div className="border-t border-slate-100 px-5 py-4 md:hidden dark:border-white/10"><a onClick={() => setMobileMenu(false)} href="#tools" className="block py-2 text-sm">Explore tools</a><a onClick={() => setMobileMenu(false)} href="#why-sow" className="block py-2 text-sm">Why Sow</a><a href="/about" className="block py-2 text-sm">About</a></div>}
      </header>

      <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-200/40 blur-[100px] dark:bg-indigo-900/20"/>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-indigo-700 shadow-sm dark:border-indigo-400/20 dark:bg-white/5 dark:text-indigo-300"><Sparkles size={13}/> YOUR CREATIVE TOOLKIT, SIMPLIFIED</div>
          <h1 className="mx-auto max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-2.8px] sm:text-7xl sm:leading-[1.04] sm:tracking-[-4px]">Make every image<br/><span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">work beautifully.</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-slate-500 sm:text-base dark:text-slate-400">A thoughtfully simple collection of free image tools. Resize, convert, compress and create — right in your browser.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400"><span className="inline-flex items-center gap-1.5"><ShieldCheck size={15} className="text-emerald-500"/> Your files stay on your device</span><span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block"/><span className="inline-flex items-center gap-1.5"><Zap size={14} className="text-amber-500"/> No account needed</span></div>
          <a href="#tools" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500">Explore all tools <ArrowUpRight size={16}/></a>
        </div>
      </section>

      <div className="mx-auto mb-10 max-w-7xl px-5 sm:px-8"><AdSlot slot="top-banner"/></div>
      <section id="tools" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 sm:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-indigo-600">THE TOOLBOX</p><h2 className="text-3xl font-semibold tracking-[-1.3px] sm:text-4xl">Find your next tool.</h2><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Everything you need, neatly in one place.</p></div>
          <button onClick={() => setOnlyFavorites(!onlyFavorites)} className={onlyFavorites ? 'inline-flex items-center gap-2 self-start rounded-xl bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-600 sm:self-auto dark:bg-rose-500/10' : 'inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 sm:self-auto dark:border-white/10 dark:bg-white/5 dark:text-slate-300'}><Heart size={15} fill={onlyFavorites ? 'currentColor' : 'none'}/> Favorites {favorites.length ? '('+favorites.length+')' : ''}</button>
        </div>
        <div className="mb-5 flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for a tool..." className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 dark:border-white/10 dark:bg-white/5 dark:text-white"/></div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? 'shrink-0 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white dark:bg-indigo-600' : 'shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-500 transition hover:border-indigo-200 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'}>{item}</button>)}</div>
        </div>
        <div className="mb-4 flex items-center justify-between"><p className="text-xs font-medium text-slate-400">{filtered.length} tools available</p><p className="hidden items-center gap-1 text-[11px] text-slate-400 sm:flex"><Command size={12}/> Tap a card to get started</p></div>
        {filtered.length ? <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map((tool, index) => <article key={tool.slug} className="group relative rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.02)] transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_14px_35px_rgba(79,70,229,0.09)] dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-indigo-400/40" style={{animationDelay: index*20+'ms'}}>
          <div className="mb-5 flex items-start justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/10 dark:text-indigo-300"><WandSparkles size={18}/></span><button aria-label="Toggle favorite" onClick={() => toggleFavorite(tool.slug)} className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-500/10"><Heart size={16} fill={favorites.includes(tool.slug) ? 'currentColor' : 'none'} className={favorites.includes(tool.slug) ? 'text-rose-500' : ''}/></button></div>
          <Link href={'/tools/'+tool.slug} className="block"><div className="mb-1 flex items-center gap-2"><h3 className="text-[14px] font-semibold tracking-[-.2px]">{tool.name}</h3>{tool.popular && <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-amber-600 dark:bg-amber-400/10 dark:text-amber-300">Popular</span>}</div><p className="min-h-[38px] text-xs leading-5 text-slate-500 dark:text-slate-400">{tool.description}</p><div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] font-medium text-slate-400 dark:border-white/10"><span>{tool.category}</span><span className="grid h-7 w-7 place-items-center rounded-lg bg-slate-50 text-slate-500 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-white/5"><ChevronRight size={15}/></span></div></Link>
        </article>)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 py-16 text-center dark:border-white/15"><Search className="mx-auto mb-3 text-slate-300" size={25}/><p className="font-semibold">No tools found</p><p className="mt-1 text-xs text-slate-400">Try another search or category.</p><button onClick={() => {setQuery('');setCategory('All tools');setOnlyFavorites(false)}} className="mt-4 text-xs font-semibold text-indigo-600">Clear filters</button></div>}
      </section>

      <section id="why-sow" className="border-y border-slate-200/70 bg-white px-5 py-16 sm:px-8 dark:border-white/10 dark:bg-white/[0.02]"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_2fr] md:items-center"><div><p className="mb-2 text-[11px] font-bold uppercase tracking-[2px] text-indigo-600">MADE FOR THE WAY YOU WORK</p><h2 className="text-3xl font-semibold tracking-[-1px]">Simple by design.<br/>Private by default.</h2></div><div className="grid gap-7 sm:grid-cols-3"><div><ShieldCheck className="mb-3 text-emerald-500" size={22}/><h3 className="text-sm font-semibold">Your files stay yours</h3><p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">Image processing is designed to happen locally in your browser.</p></div><div><Zap className="mb-3 text-amber-500" size={22}/><h3 className="text-sm font-semibold">Fast and focused</h3><p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">No clutter, no complicated setup. Just tools that do the job.</p></div><div><Sparkles className="mb-3 text-indigo-500" size={22}/><h3 className="text-sm font-semibold">One creative space</h3><p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">A growing toolkit for everyday image tasks and workflows.</p></div></div></div></section>
      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8"><Link href="/" className="text-base font-bold tracking-tight text-slate-800 dark:text-white">sow<span className="text-indigo-600">.</span></Link><p>Thoughtful image tools. Made simple.</p><div className="flex gap-5"><Link href="/about" className="hover:text-indigo-600">About</Link><Link href="/privacy-policy" className="hover:text-indigo-600">Privacy</Link><Link href="/terms" className="hover:text-indigo-600">Terms</Link><Link href="/contact" className="hover:text-indigo-600">Contact</Link></div></footer>
    </main>
  );
}
