import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Car } from './data/cars';
import { priceRange, useStore, lakh, onRoad } from './lib';

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="flex items-center gap-3">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6e3a1"/><stop offset=".5" stopColor="#c9a24a"/><stop offset="1" stopColor="#8a6a22"/></linearGradient></defs>
        <path d="M32 3 57 17v30L32 61 7 47V17Z" fill="none" stroke="url(#g)" strokeWidth="2.5"/>
        <path d="M17 44 32 17l15 27M23 35h18" fill="none" stroke="url(#g)" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M14 49c10-6 26-6 36 0" fill="none" stroke="url(#g)" strokeWidth="1.5"/>
      </svg>
      <span className="leading-none">
        <span className="block font-serif text-lg tracking-[.18em] gold-text">ARKO'S</span>
        <span className="block text-[10px] tracking-[.55em] text-neutral-300">GARAGE</span>
      </span>
    </span>
  );
}

const Silhouette = () => (
  <svg viewBox="0 0 320 120" className="w-4/5 opacity-50" aria-hidden="true">
    <path d="M14 82c2-18 20-22 44-26 24-20 52-30 92-30 38 0 62 12 86 30 40 3 66 10 70 28v8h-32a26 26 0 0 0-50 0H102a26 26 0 0 0-50 0H14Z" fill="none" stroke="#c9a24a" strokeWidth="2"/>
    <circle cx="77" cy="92" r="19" fill="none" stroke="#c9a24a" strokeWidth="2"/><circle cx="249" cy="92" r="19" fill="none" stroke="#c9a24a" strokeWidth="2"/>
  </svg>
);

const cache = new Map<string, Promise<string | null>>();
function wikiImage(title: string) {
  if (!cache.has(title)) cache.set(title, fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`)
    .then(r => r.ok ? r.json() : null).then(j => !j?.thumbnail ? null : j.originalimage?.width > 960 ? (j.thumbnail.source as string).replace(/\/\d+px-/, '/960px-') : j.originalimage?.source ?? j.thumbnail.source).catch(() => null));
  return cache.get(title)!;
}
export function Photo({ title, alt, className = '', eager = false }: { title: string; alt: string; className?: string; eager?: boolean }) {
  const [src, setSrc] = useState<string | null>(null);
  const [state, setState] = useState<'load'|'ok'|'none'>('load');
  useEffect(() => { let on = true; setState('load'); wikiImage(title).then(s => { if (!on) return; setSrc(s); if (!s) setState('none'); }); return () => { on = false; }; }, [title]);
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-neutral-800 to-black flex items-center justify-center ${className}`}>
      {state !== 'ok' && <div className={`absolute inset-0 flex items-center justify-center ${state === 'load' ? 'animate-pulse' : ''}`}><Silhouette/></div>}
      {src && state !== 'none' && <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onLoad={() => setState('ok')} onError={() => setState('none')} className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}/>}
    </div>
  );
}

export function useToggles(car: Car) {
  const [favs, setFavs] = useStore<string[]>('favs', []);
  const [cmp, setCmp] = useStore<string[]>('compare', []);
  return {
    fav: favs.includes(car.id), inCmp: cmp.includes(car.id), full: cmp.length >= 3,
    toggleFav: () => setFavs(f => f.includes(car.id) ? f.filter(x => x !== car.id) : [...f, car.id]),
    toggleCmp: () => setCmp(c => c.includes(car.id) ? c.filter(x => x !== car.id) : c.length >= 3 ? c : [...c, car.id]),
  };
}

export function CarCard({ car }: { car: Car }) {
  const t = useToggles(car);
  const [city] = useStore('city', 'Siliguri');
  return (
    <article className="card group">
      <Link to={`/car/${car.id}`} aria-label={`${car.brand} ${car.name}`}>
        <Photo title={car.wiki} alt={`${car.brand} ${car.name}`} className="aspect-[16/10] group-hover:brightness-110"/>
      </Link>
      <div className="p-4 flex flex-col grow">
        <p className="eyebrow">{car.brand}</p>
        <h3 className="font-serif text-xl"><Link to={`/car/${car.id}`}>{car.name}</Link></h3>
        <p className="text-xs text-neutral-400">{car.body} · {car.fuels.join(' / ')}</p>
        <p className="mt-3 text-sm font-semibold">{priceRange(car)}</p>
        <p className="text-[11px] text-neutral-500">{car.min != null ? <>Ex-showroom · est. on-road in {city} from {lakh(onRoad(car.min * 1e5, car, { city }).total / 1e5)}</> : 'Check with the dealer'}</p>
        <div className="mt-auto pt-3 flex gap-2">
          <button className="chip" aria-pressed={t.fav} onClick={t.toggleFav}>{t.fav ? '♥ Saved' : '♡ Save'}</button>
          <button className="chip" aria-pressed={t.inCmp} disabled={!t.inCmp && t.full} onClick={t.toggleCmp}>{t.inCmp ? '✓ Comparing' : t.full ? 'Compare full' : '+ Compare'}</button>
        </div>
      </div>
    </article>
  );
}

export const Grid = ({ cars }: { cars: Car[] }) => <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{cars.map(c => <CarCard key={c.id} car={c}/>)}</div>;

export function Section({ title, sub, to, children }: { title: string; sub?: string; to?: string; children: ReactNode }) {
  return (
    <section className="wrap py-12">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div><h2 className="font-serif text-2xl sm:text-3xl">{title}</h2>{sub && <p className="text-sm text-neutral-400 mt-1">{sub}</p>}<div className="rule"/></div>
        {to && <Link to={to} className="text-sm text-[#d8b65c] whitespace-nowrap">View all →</Link>}
      </div>
      {children}
    </section>
  );
}
export const Field = ({ label, children }: { label: string; children: ReactNode }) => <label className="block text-sm"><span className="text-neutral-400">{label}</span><div className="mt-1">{children}</div></label>;
