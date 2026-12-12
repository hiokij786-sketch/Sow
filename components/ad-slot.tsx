'use client';
export default function AdSlot({slot}:{slot:'top-banner'|'in-feed'|'sidebar'|'bottom'}){
 const sizes={ 'top-banner':'h-[90px] max-w-[728px]','in-feed':'h-[90px] max-w-[728px]','sidebar':'h-[250px] max-w-[300px]','bottom':'h-[90px] max-w-[728px]'};
 return <div aria-label="Advertisement placeholder" className={`mx-auto flex w-full ${sizes[slot]} items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 text-center`}><div><p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-slate-400">Advertisement</p><p className="mt-1 text-[10px] text-slate-300">Ad space</p></div></div>;
}
