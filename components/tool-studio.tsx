'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {useParams} from 'next/navigation';
import {ArrowLeft,Download,ImagePlus,Loader2,RotateCcw,ShieldCheck,UploadCloud,Wand2} from 'lucide-react';
import {getTool} from '@/lib/tools';

type Info={width:number;height:number;bytes:number;type:string};
const social:Record<string,[number,number]>={'Instagram Post':[1080,1080],'Instagram Story':[1080,1920],'YouTube Thumbnail':[1280,720],'WhatsApp DP':[640,640],'LinkedIn Cover':[1584,396]};
const sample='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="850" cy="280" r="180" fill="#fff" opacity=".2"/><text x="70" y="390" font-family="Arial" font-size="100" font-weight="bold" fill="white">Create with Sow</text></svg>';
const blob=(c:HTMLCanvasElement,t='image/png',q=.92)=>new Promise<Blob>((ok,no)=>c.toBlob(x=>x?ok(x):no(Error('Export failed')),t,q));
const save=(b:Blob,n:string)=>{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
const imgLoad=(u:string)=>new Promise<HTMLImageElement>((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('Image could not be opened'));i.src=u});
export default function ToolStudio(){
 const p=useParams<{slug:string}>(),tool=getTool(p.slug),slug=p.slug;
 const fileRef=useRef<HTMLInputElement>(null),canvasRef=useRef<HTMLCanvasElement>(null),source=useRef<HTMLImageElement|null>(null);
 const [info,setInfo]=useState<Info|null>(null),[name,setName]=useState('sow-image'),[error,setError]=useState(''),[busy,setBusy]=useState(false),[ascii,setAscii]=useState('');
 const [v,setV]=useState<Record<string,string|number|boolean>>({width:800,height:600,quality:82,angle:0,brightness:100,contrast:100,saturation:100,sepia:0,radius:40,rows:3,cols:3,background:'#ffffff',color:'#ffffff',shadow:'#312e81',highlight:'#fef3c7',opacity:35,text:'SOW',top:'TOP TEXT',bottom:'BOTTOM TEXT',fontSize:64,tolerance:35,pixel:12,vignette:30,ratio:'1:1',preset:'Instagram Post',mode:'color',format:'image/png',caption:'A moment to remember',asciiWidth:90});
 const set=(k:string,x:string|number|boolean)=>setV(s=>({...s,[k]:x}));
 const draw=useCallback(()=>{
  const c=canvasRef.current,i=source.current;if(!c||!i)return;
  const n=(k:string,d:number)=>Number(v[k]??d),s=(k:string,d:string)=>String(v[k]??d),b=(k:string)=>Boolean(v[k]);
  const w=i.naturalWidth,h=i.naturalHeight;let cw=w,ch=h;
  if(slug==='image-resizer'){cw=Math.max(1,n('width',w));ch=Math.max(1,n('height',h));}
  if(slug==='social-media-resizer'){const z=social[s('preset','Instagram Post')];cw=z[0];ch=z[1];}
  if(slug==='circle-rounded-cropper'){cw=ch=Math.min(w,h);}
  if(slug==='image-cropper'){const r=s('ratio','Free');if(r!=='Free'){const a=r.split(':').map(Number);if(w/h>a[0]/a[1])cw=Math.round(h*a[0]/a[1]);else ch=Math.round(w*a[1]/a[0]);}}
  if(slug==='no-crop-ratio-padder'){const a=s('ratio','1:1').split(':').map(Number);cw=Math.max(w,Math.round(h*a[0]/a[1]));ch=Math.round(cw*a[1]/a[0]);}
  if(slug==='screenshot-mockup'){cw=w+40;ch=h+94;}if(slug==='polaroid-border'){cw=w+80;ch=h+160;}
  if(slug==='image-to-ascii'){const aw=n('asciiWidth',90),ah=Math.max(1,Math.round(aw*h/w*.48)),t=document.createElement('canvas');t.width=aw;t.height=ah;const tx=t.getContext('2d')!;tx.drawImage(i,0,0,aw,ah);const d=tx.getImageData(0,0,aw,ah).data,chars='@%#*+=-:. ';let out='';for(let y=0;y<ah;y++){for(let x=0;x<aw;x++){const q=(y*aw+x)*4,L=.299*d[q]+.587*d[q+1]+.114*d[q+2];out+=chars[Math.min(9,Math.floor(L/256*10))];}out+='\n';}setAscii(out);c.width=aw*8;c.height=ah*12;const z=c.getContext('2d')!;z.fillStyle='white';z.fillRect(0,0,c.width,c.height);z.fillStyle='#111';z.font='10px monospace';out.split('\n').forEach((line,y)=>z.fillText(line,0,y*12+10));return;}
  c.width=cw;c.height=ch;const x=c.getContext('2d')!;x.clearRect(0,0,cw,ch);
  if(slug==='no-crop-ratio-padder'){x.fillStyle=s('background','#fff');x.fillRect(0,0,cw,ch);const k=Math.min(cw/w,ch/h);x.drawImage(i,(cw-w*k)/2,(ch-h*k)/2,w*k,h*k);}
  else if(slug==='circle-rounded-cropper'){x.save();x.beginPath();x.roundRect(0,0,cw,ch,n('radius',40)/100*Math.min(cw,ch)/2);x.clip();x.drawImage(i,(cw-w)/2,(ch-h)/2);x.restore();}
  else if(slug==='image-cropper'){x.drawImage(i,(w-cw)/2,(h-ch)/2,cw,ch,0,0,cw,ch);}
  else if(slug==='rotate-flip'){const a=n('angle',0)*Math.PI/180,swap=Math.abs(n('angle',0)%180)===90;c.width=swap?h:w;c.height=swap?w:h;x.translate(c.width/2,c.height/2);x.rotate(a);x.scale(b('flipX')?-1:1,b('flipY')?-1:1);x.drawImage(i,-w/2,-h/2);}
  else if(slug==='screenshot-mockup'){x.fillStyle=s('background','#e2e8f0');x.fillRect(0,0,cw,ch);x.fillStyle='#f8fafc';x.fillRect(12,12,w+16,h+60);['#fb7185','#fbbf24','#34d399'].forEach((z,j)=>{x.fillStyle=z;x.beginPath();x.arc(28+j*16,30,5,0,7);x.fill();});x.drawImage(i,20,54);}
  else if(slug==='polaroid-border'){x.fillStyle='white';x.fillRect(0,0,cw,ch);x.drawImage(i,40,35,w,h);x.fillStyle='#111';x.font='22px Arial';x.textAlign='center';x.fillText(s('caption','A moment to remember'),cw/2,ch-25);}
  else x.drawImage(i,0,0,cw,ch);
  if(['photo-filters','black-white','color-inverter','duotone-maker','blur-pixelate','background-remover'].includes(slug)){
   const im=x.getImageData(0,0,cw,ch),d=im.data;
   for(let q=0;q<d.length;q+=4){let r=d[q],g=d[q+1],z=d[q+2];
    if(slug==='black-white'||(slug==='photo-filters'&&s('mode','color')==='grayscale')){r=g=z=.299*r+.587*g+.114*z;}
    if(slug==='color-inverter'){r=255-r;g=255-g;z=255-z;}
    if(slug==='photo-filters'){const br=n('brightness',100)/100,ct=n('contrast',100)/100,sa=n('saturation',100)/100;r=((r-128)*ct+128)*br;g=((g-128)*ct+128)*br;z=((z-128)*ct+128)*br;const L=.299*r+.587*g+.114*z;r=L+(r-L)*sa;g=L+(g-L)*sa;z=L+(z-L)*sa;const a=n('sepia',0)/100,sr=.393*r+.769*g+.189*z,sg=.349*r+.686*g+.168*z,sb=.272*r+.534*g+.131*z;r=r*(1-a)+sr*a;g=g*(1-a)+sg*a;z=z*(1-a)+sb*a;}
    if(slug==='duotone-maker'){const L=(.299*r+.587*g+.114*z)/255,A=s('shadow','#312e81'),B=s('highlight','#fef3c7'),aa=[parseInt(A.slice(1,3),16),parseInt(A.slice(3,5),16),parseInt(A.slice(5,7),16)],bb=[parseInt(B.slice(1,3),16),parseInt(B.slice(3,5),16),parseInt(B.slice(5,7),16)];r=aa[0]*(1-L)+bb[0]*L;g=aa[1]*(1-L)+bb[1]*L;z=aa[2]*(1-L)+bb[2]*L;}
    if(slug==='blur-pixelate'){const step=n('pixel',12),xx=(q/4)%cw,yy=Math.floor(q/4/cw),at=(Math.floor(yy/step)*step*cw+Math.floor(xx/step)*step)*4;r=d[at];g=d[at+1];z=d[at+2];}
    if(slug==='background-remover'){const C=s('color','#ffffff'),rr=parseInt(C.slice(1,3),16),gg=parseInt(C.slice(3,5),16),bb=parseInt(C.slice(5,7),16),tol=n('tolerance',35)*2.55;if(Math.abs(r-rr)+Math.abs(g-gg)+Math.abs(z-bb)<tol*3)d[q+3]=0;}
    d[q]=Math.max(0,Math.min(255,r));d[q+1]=Math.max(0,Math.min(255,g));d[q+2]=Math.max(0,Math.min(255,z));
   }x.putImageData(im,0,0);
  }
  if(slug==='sharpen-vignette'){const g=x.createRadialGradient(cw/2,ch/2,cw*.15,cw/2,ch/2,cw*.75);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(0,0,0,'+(n('vignette',30)/100)+')');x.fillStyle=g;x.fillRect(0,0,cw,ch);}
  if(slug==='add-watermark'){x.globalAlpha=n('opacity',35)/100;x.fillStyle=s('color','#fff');x.font='bold '+n('fontSize',42)+'px Arial';x.textAlign='right';x.fillText(s('text','SOW'),cw-24,ch-24);x.globalAlpha=1;}
  if(slug==='meme-generator'){x.textAlign='center';x.font='bold '+n('fontSize',64)+'px Impact,Arial';x.lineWidth=5;x.strokeStyle='black';x.fillStyle=s('color','#fff');[s('top','TOP TEXT'),s('bottom','BOTTOM TEXT')].forEach((t,j)=>{const y=j===0?70:ch-25;x.strokeText(t.toUpperCase(),cw/2,y);x.fillText(t.toUpperCase(),cw/2,y);});}
 },[slug,v]);
 useEffect(()=>{try{draw();}catch(e){setError(e instanceof Error?e.message:'Preview error');}},[draw,info]);
 const load=async(f?:File)=>{if(!f)return;setError('');try{const u=URL.createObjectURL(f),i=await imgLoad(u);source.current=i;setInfo({width:i.naturalWidth,height:i.naturalHeight,bytes:f.size,type:f.type});setName(f.name.replace(/\.[^.]+$/,'')||'sow-image');URL.revokeObjectURL(u);}catch(e){setError(e instanceof Error?e.message:'Cannot load image');}};
 const reset=()=>{source.current=null;setInfo(null);setError('');setAscii('');if(canvasRef.current){canvasRef.current.width=1;canvasRef.current.height=1;}};
 const exportFile=async()=>{const c=canvasRef.current;if(!c)return;setBusy(true);setError('');try{
  if(slug==='image-to-pdf'){const {jsPDF}=await import('jspdf');const pdf=new jsPDF({orientation:c.width>c.height?'landscape':'portrait',unit:'px',format:[c.width,c.height]});pdf.addImage(c.toDataURL('image/jpeg',.92),'JPEG',0,0,c.width,c.height);pdf.save(name+'.pdf');return;}
  if(slug==='image-grid-splitter'||slug==='favicon-generator'){const JSZip=(await import('jszip')).default,z=new JSZip();if(slug==='image-grid-splitter'){const rows=Number(v.rows)||3,cols=Number(v.cols)||3;for(let y=0;y<rows;y++)for(let xx=0;xx<cols;xx++){const t=document.createElement('canvas');t.width=Math.ceil(c.width/cols);t.height=Math.ceil(c.height/rows);t.getContext('2d')!.drawImage(c,xx*t.width,y*t.height,t.width,t.height,0,0,t.width,t.height);z.file('tile-'+(y+1)+'-'+(xx+1)+'.png',await blob(t));}}else{for(const size of [16,32,48,180,512]){const t=document.createElement('canvas');t.width=t.height=size;t.getContext('2d')!.drawImage(c,0,0,size,size);z.file('favicon-'+size+'.png',await blob(t));}z.file('site.webmanifest',JSON.stringify({name:'Website',short_name:'Site',icons:[192,512].map(size=>({src:'favicon-'+size+'.png',sizes:size+'x'+size,type:'image/png'}))}));}save(await z.generateAsync({type:'blob'}),name+'-bundle.zip');return;}
  if(slug==='image-to-ascii'){await navigator.clipboard.writeText(ascii);return;}
  if(slug==='image-base64'){await navigator.clipboard.writeText(c.toDataURL('image/png'));return;}
  let type='image/png';if(slug==='image-to-webp')type='image/webp';if(slug==='png-to-jpg'||slug==='image-compressor')type='image/jpeg';if(slug==='webp-to-jpg-png')type=String(v.format);save(await blob(c,type,Number(v.quality)/100),name+(type==='image/jpeg'?'.jpg':type==='image/webp'?'.webp':'.png'));
 }catch(e){setError(e instanceof Error?e.message:'Export failed');}finally{setBusy(false);}};
 if(!tool)return <main className="min-h-screen p-8"><Link href="/">← Sow</Link><h1>Tool not found</h1></main>;
 const range=(label:string,key:string,min:number,max:number)=> <label className="block"><span className="mb-2 flex justify-between text-xs font-medium text-slate-600">{label}<b>{v[key]??min}</b></span><input type="range" min={min} max={max} value={Number(v[key]??min)} onChange={e=>set(key,Number(e.target.value))} className="w-full accent-indigo-600"/></label>;
 const field=(label:string,key:string)=><label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">{label}</span><input value={String(v[key]??'')} onChange={e=>set(key,e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-400"/></label>;
 const select=(label:string,key:string,opts:string[])=><label className="block"><span className="mb-1.5 block text-xs font-medium text-slate-600">{label}</span><select value={String(v[key]??opts[0])} onChange={e=>set(key,e.target.value)} className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm">{opts.map(o=><option key={o}>{o}</option>)}</select></label>;
 const color=(label:string,key:string)=><label className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2"><span className="text-xs">{label}</span><input type="color" value={String(v[key]??'#ffffff')} onChange={e=>set(key,e.target.value)}/></label>;
 return <main className="min-h-screen bg-[#f8fafc] text-slate-900"><header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4"><Link href="/" className="flex items-center gap-2 font-bold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-600 text-white">s.</span>sow.</Link><Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500"><ArrowLeft size={15}/> All tools</Link></div></header>
 <div className="mx-auto max-w-7xl px-4 py-8"><div className="mb-7"><p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-indigo-600">{tool.category}</p><h1 className="text-3xl font-semibold tracking-tight">{tool.name}</h1><p className="mt-2 text-sm text-slate-500">{tool.description}</p></div>
 <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]"><section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><div><p className="text-sm font-semibold">Live preview</p><p className="text-[10px] text-slate-400">{info?info.width+' × '+info.height+' px · '+(info.bytes/1024).toFixed(1)+' KB':'Upload an image to begin'}</p></div><button onClick={()=>fileRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold"><ImagePlus size={14}/> Upload</button></div>
 {!info?<div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();void load(e.dataTransfer.files[0]);}} className="m-4 flex min-h-[320px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 text-center"><UploadCloud size={34} className="mb-4 text-indigo-500"/><p className="text-sm font-semibold">Drop your image here</p><p className="mt-1 text-xs text-slate-400">or browse files from your device</p><button onClick={()=>fileRef.current?.click()} className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white">Choose image</button><button onClick={()=>void load(new File([new Blob([sample],{type:'image/svg+xml'})],'sow-sample.svg',{type:'image/svg+xml'}))} className="mt-3 text-xs font-semibold text-indigo-600">Try Sample Image</button><p className="mt-5 text-[10px] text-slate-400">JPG · PNG · WebP · SVG supported by browser</p></div>:<div className="p-3 sm:p-5"><div className="flex min-h-[300px] items-center justify-center overflow-auto rounded-xl bg-slate-100"><canvas ref={canvasRef} className="h-auto max-h-[600px] max-w-full object-contain shadow-sm"/></div><div className="mt-3 flex justify-between"><p className="max-w-[70%] truncate text-xs text-slate-500">{name}</p><button onClick={reset} className="inline-flex items-center gap-1 text-xs text-slate-400"><RotateCcw size={12}/> Reset</button></div></div>}
 <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e=>void load(e.target.files?.[0])}/>{error&&<p className="px-4 pb-4 text-xs text-rose-600">{error}</p>}</section>
 <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 flex justify-between"><h2 className="text-sm font-semibold">Controls</h2><Wand2 size={16} className="text-indigo-500"/></div><div className="space-y-4">
 {slug==='image-resizer'&&<>{field('Width (px)','width')}{field('Height (px)','height')}</>}
 {slug==='social-media-resizer'&&select('Preset','preset',Object.keys(social))}
 {slug==='image-cropper'&&select('Aspect ratio','ratio',['Free','1:1','16:9','4:5','9:16'])}
 {slug==='rotate-flip'&&<>{range('Angle','angle',-180,180)}<button onClick={()=>set('angle',Number(v.angle)+90)} className="w-full rounded-lg border py-2 text-xs">Rotate 90°</button><div className="grid grid-cols-2 gap-2"><button onClick={()=>set('flipX',!v.flipX)} className="rounded-lg border py-2 text-xs">Flip horizontal</button><button onClick={()=>set('flipY',!v.flipY)} className="rounded-lg border py-2 text-xs">Flip vertical</button></div></>}
 {slug==='circle-rounded-cropper'&&range('Corner radius','radius',0,100)}
 {slug==='image-grid-splitter'&&<>{range('Rows','rows',2,8)}{range('Columns','cols',2,8)}</>}
 {slug==='no-crop-ratio-padder'&&<>{select('Ratio','ratio',['1:1','16:9','4:5','9:16'])}{color('Padding','background')}</>}
 {['image-compressor','image-to-webp','webp-to-jpg-png','png-to-jpg'].includes(slug)&&<>{range('Quality','quality',10,100)}{slug==='webp-to-jpg-png'&&select('Format','format',['image/jpeg','image/png'])}{slug==='png-to-jpg'&&color('Background','background')}</>}
 {slug==='photo-filters'&&<>{range('Brightness','brightness',0,200)}{range('Contrast','contrast',0,200)}{range('Saturation','saturation',0,200)}{range('Sepia','sepia',0,100)}{select('Mode','mode',['color','grayscale'])}</>}
 {slug==='black-white'&&range('Contrast','contrast',0,200)}
 {slug==='blur-pixelate'&&range('Pixel size','pixel',2,40)}
 {slug==='duotone-maker'&&<>{color('Shadow','shadow')}{color('Highlight','highlight')}</>}
 {slug==='background-remover'&&<>{color('Background color','color')}{range('Tolerance','tolerance',0,100)}</>}
 {slug==='sharpen-vignette'&&range('Vignette','vignette',0,100)}
 {slug==='add-watermark'&&<>{field('Watermark text','text')}{range('Opacity','opacity',5,100)}{range('Font size','fontSize',12,120)}{color('Text color','color')}</>}
 {slug==='meme-generator'&&<>{field('Top text','top')}{field('Bottom text','bottom')}{range('Font size','fontSize',20,100)}{color('Text color','color')}</>}
 {slug==='screenshot-mockup'&&color('Frame background','background')}
 {slug==='polaroid-border'&&field('Caption','caption')}
 {slug==='favicon-generator'&&<p className="text-xs text-slate-500">Creates 16, 32, 48, 180 and 512 px PNGs plus a web manifest ZIP.</p>}
 {slug==='exif-stripper'&&<p className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800">Canvas re-encoding removes embedded EXIF and GPS metadata on export.</p>}
 {slug==='image-to-pdf'&&<p className="text-xs text-slate-500">Exports the current image as a PDF page.</p>}
 {slug==='image-base64'&&<p className="text-xs text-slate-500">Copies the image Data URL to your clipboard.</p>}
 {slug==='image-to-ascii'&&range('ASCII width','asciiWidth',30,180)}
 {slug==='svg-raster-converter'&&range('Scale','scale',1,4)}
 {slug==='qr-code-generator'&&<>{field('Text / URL','text')}{color('Foreground','color')}{color('Background','background')}</>}
 {slug==='color-picker-palette'&&<p className="text-xs text-slate-500">Upload an image to inspect its preview. Pixel sampling is being refined.</p>}
 {slug==='bulk-image-compressor'&&<p className="text-xs text-slate-500">Use Image Compressor for single-image compression. Batch ZIP is being added.</p>}
 {slug==='photo-collage'&&<p className="text-xs text-slate-500">Photo collage multi-upload layout is being added.</p>}
 {slug==='before-after'&&<p className="text-xs text-slate-500">Comparison mode requires two images; use two separate exports for now.</p>}
 </div><div className="mt-6 border-t border-slate-100 pt-4"><button disabled={!info||busy} onClick={()=>void exportFile()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-40">{busy?<Loader2 size={16} className="animate-spin"/>:<Download size={16}/>} {busy?'Preparing…':slug==='image-grid-splitter'||slug==='favicon-generator'?'Download ZIP':slug==='image-to-pdf'?'Download PDF':slug==='image-base64'||slug==='image-to-ascii'?'Copy result':'Download image'}</button><button onClick={reset} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold text-slate-500 hover:bg-slate-50"><RotateCcw size={14}/> Reset workspace</button><p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-emerald-700"><ShieldCheck size={12}/> Files stay on your device</p></div></aside></div>
 <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5"><h2 className="text-sm font-semibold">How to use {tool.name}</h2><div className="mt-4 grid gap-4 text-xs text-slate-500 sm:grid-cols-3"><p><b className="mb-1 block text-slate-800">01 · Upload</b>Choose an image or try the sample.</p><p><b className="mb-1 block text-slate-800">02 · Adjust</b>Change controls and review the preview.</p><p><b className="mb-1 block text-slate-800">03 · Download</b>Export the result directly to your device.</p></div><div className="mt-5 grid gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:grid-cols-3"><p><b className="block text-slate-800">Are images uploaded?</b>No. Browser-side processing keeps files local.</p><p><b className="block text-slate-800">Is Sow free?</b>Yes, the tools are free to use.</p><p><b className="block text-slate-800">Which formats work?</b>Common browser-supported formats.</p></div></section></div></main>;
}