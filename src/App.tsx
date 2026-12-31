import { useEffect, useState } from 'react';
import { HashRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CARS } from './data/cars';
import { CITIES, priceRange, useStore } from './lib';
import { Logo } from './ui';
import * as P from './pages';

const NAV = [['/cars','Showroom'],['/brands','Brands'],['/compare','Compare'],['/recommend','For you'],['/on-road','On-road'],['/emi','EMI'],['/favourites','Favourites'],['/contact','Contact']];

function Search() {
  const [q, setQ] = useState('');
  const go = useNavigate();
  const s = q.trim().toLowerCase();
  const hits = s ? CARS.filter(c => `${c.brand} ${c.name}`.toLowerCase().includes(s)).slice(0, 6) : [];
  return (
    <form className="relative w-full max-w-xs" role="search" onSubmit={e => { e.preventDefault(); go(`/cars?q=${encodeURIComponent(q)}`); setQ(''); }}>
      <input className="input !py-1.5" type="search" aria-label="Search cars" placeholder="Search cars…" value={q} onChange={e => setQ(e.target.value)}/>
      {s && <ul className="absolute z-50 mt-1 w-full rounded-lg border border-white/10 bg-neutral-950 shadow-2xl">
        {hits.map(c => <li key={c.id}><Link onClick={() => setQ('')} to={`/car/${c.id}`} className="block px-3 py-2 hover:bg-white/10 text-sm">{c.brand} {c.name}<span className="block text-[11px] text-neutral-500">{priceRange(c)}</span></Link></li>)}
        {!hits.length && <li className="px-3 py-2 text-sm text-neutral-500">No matches</li>}
      </ul>}
    </form>
  );
}

function Shell() {
  const [open, setOpen] = useState(false);
  const [city, setCity] = useStore('city', 'Siliguri');
  const [cmp] = useStore<string[]>('compare', []);
  const [favs] = useStore<string[]>('favs', []);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;
  const link = ([to, l]: string[]) => <NavLink key={to} to={to} className={({ isActive }) => `py-2 whitespace-nowrap ${isActive ? 'text-[#d8b65c]' : 'text-neutral-300 hover:text-white'}`}>{l}{to === '/compare' && cmp.length ? ` (${cmp.length})` : ''}{to === '/favourites' && favs.length ? ` (${favs.length})` : ''}</NavLink>;
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur">
        <div className="wrap flex items-center gap-2 sm:gap-4 py-3">
          <Link to="/" aria-label="ARKO'S GARAGE home"><Logo size={34}/></Link>
          <div className="ml-auto hidden md:block w-64"><Search/></div>
          <select aria-label="City" className="input !w-[6.5rem] !py-1.5 !px-2 ml-auto md:ml-0 shrink-0" value={city} onChange={e => setCity(e.target.value)}>{Object.keys(CITIES).map(c => <option key={c}>{c}</option>)}</select>
          <button className="lg:hidden chip shrink-0" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}<span className="sr-only"> Menu</span></button>
        </div>
        <nav className="wrap hidden lg:flex gap-7 pb-2 text-sm">{NAV.map(link)}</nav>
        {open && <nav className="wrap lg:hidden flex flex-col pb-4"><div className="md:hidden pb-2"><Search/></div>{NAV.map(link)}</nav>}
      </header>
      <p className="bg-[#1a1508] text-[#e4cd8a] text-center text-xs px-4 py-2">Prices checked 31 December 2026. Many brands raise prices from 1 January 2027 — confirm with a dealer.</p>
      <main key={pathname} className="page min-h-[60vh]">
        <Routes>
          <Route path="/" element={<P.Home/>}/><Route path="/cars" element={<P.Listing/>}/><Route path="/car/:id" element={<P.Detail/>}/>
          <Route path="/brands" element={<P.Brands/>}/><Route path="/brand/:name" element={<P.BrandPage/>}/><Route path="/compare" element={<P.Compare/>}/>
          <Route path="/emi" element={<P.Emi/>}/><Route path="/on-road" element={<P.OnRoadPage/>}/><Route path="/favourites" element={<P.Favourites/>}/>
          <Route path="/recommend" element={<P.Recommend/>}/><Route path="/contact" element={<P.Contact/>}/><Route path="/about" element={<P.About/>}/><Route path="*" element={<P.NotFound/>}/>
        </Routes>
      </main>
      <footer className="border-t border-[#c9a24a]/30 mt-16 bg-neutral-950">
        <div className="wrap py-10 grid sm:grid-cols-3 gap-8 text-sm text-neutral-400">
          <div><Logo/><p className="mt-3">Your Gateway to the World of Automobiles.</p><p>Siliguri, West Bengal, India</p></div>
          <div className="grid grid-cols-2 gap-1">{NAV.map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}<Link to="/about">Data & sources</Link></div>
          <p>All prices are estimates for information and may change without notice. Vehicle names and trademarks belong to their manufacturers. ARKO'S GARAGE is not claiming to be an authorised dealer of any brand listed.</p>
        </div>
        <p className="text-center text-xs text-neutral-600 pb-6">© 2026 ARKO'S GARAGE</p>
      </footer>
      {wa && <a href={`https://wa.me/${wa}?text=${encodeURIComponent("Hello ARKO'S GARAGE, I have a car enquiry.")}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25d366] text-black px-5 py-3 font-semibold shadow-xl">WhatsApp</a>}
    </>
  );
}
export default function App() { return <HashRouter><Shell/></HashRouter>; }
