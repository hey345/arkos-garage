import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ARCHIVE, BEST_SELLERS, BRANDS, CARS, SOURCES, type Car } from './data/cars';
import { CITIES, emi, inr, lakh, onRoad, priceRange, useStore } from './lib';
import { CarCard, Field, Grid, Photo, Section, useToggles } from './ui';

const byId = (id: string) => CARS.find(c => c.id === id);
const pick = (ids: string[]) => ids.map(byId).filter(Boolean) as Car[];
const full = (c: Car) => `${c.brand} ${c.name}`;
const has = (c: Car, f: string) => (c.fuels as string[]).includes(f);
const tier = (c: Car) => BRANDS.find(b => b.name === c.brand)!.tier;
const isSports = (c: Car) => c.body === 'Coupé' || c.body === 'Convertible' || /AMG|^M\d| RS$|GTI/.test(c.name);
const isSuper = (c: Car) => ['Lamborghini','Ferrari','McLaren'].includes(c.brand) && c.body === 'Coupé';

export const CATEGORIES: [string, (c: Car) => boolean][] = [
  ['Hatchbacks', c => c.body === 'Hatchback'], ['Sedans', c => c.body === 'Sedan'], ['Compact SUVs', c => c.body === 'Compact SUV'],
  ['SUVs', c => c.body === 'SUV'], ['MUVs & MPVs', c => c.body === 'MUV/MPV'], ['Electric', c => has(c, 'Electric')],
  ['Hybrid', c => has(c, 'Hybrid')], ['Luxury', c => tier(c) === 'Luxury' || tier(c) === 'Ultra-luxury'], ['Sports', isSports], ['Supercars', isSuper],
];
const BUDGETS: [string, number, number][] = [['Under ₹6,00,000',0,6],['₹6 – 10 lakh',6,10],['₹10 – 20 lakh',10,20],['₹20 – 50 lakh',20,50],['₹50 lakh – 1 crore',50,100],['Above ₹1 crore',100,1e5]];

export function Home() {
  const [recent] = useStore<string[]>('recent', []);
  const row = (f: (c: Car) => boolean, n = 4) => CARS.filter(c => c.min != null && f(c)).slice(0, n);
  return (
    <>
      <section className="relative min-h-[82vh] flex items-end overflow-hidden">
        <Photo title="Rolls-Royce Spectre" alt="Luxury coupé" eager className="!absolute inset-0 hero-zoom"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20"/>
        <div className="wrap relative pb-16 rise">
          <p className="eyebrow">Siliguri · West Bengal</p>
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl gold-text leading-tight">ARKO'S GARAGE</h1>
          <p className="text-lg sm:text-2xl font-light mt-2">Your Gateway to the World of Automobiles.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/cars" className="btn">Explore the showroom</Link><Link to="/compare" className="btn-ghost">Compare cars</Link><Link to="/on-road" className="btn-ghost">On-road price</Link></div>
        </div>
      </section>
      <Section title="Featured automobiles" to="/cars"><Grid cars={pick(['tata-sierra','mahindra-xuv-7xo','maruti-suzuki-victoris','mercedes-benz-g-class'])}/></Section>
      <Section title="Latest launches in India" to="/cars?sort=latest"><Grid cars={pick(['honda-alpha','hyundai-bayon','mg-hector-tomahawk-ev','bmw-7-series'])}/></Section>
      <Section title="Best-selling cars" sub="Drawn from November 2026 sales reports: Dzire, Swift, Wagon R, Ertiga and Nexon led; Scorpio was also in the top ten."><Grid cars={pick(BEST_SELLERS.slice(0, 4))}/></Section>
      <Section title="Luxury collection" to="/cars?category=Luxury"><Grid cars={pick(['bmw-x5','mercedes-benz-s-class','land-rover-range-rover-sport','porsche-911'])}/></Section>
      <Section title="Electric collection" to="/cars?category=Electric"><Grid cars={pick(['tata-harrier-ev','mahindra-xev-9e','byd-seal','mg-windsor-ev'])}/></Section>
      <Section title="Browse by manufacturer" to="/brands"><BrandTiles/></Section>
      <Section title="Browse by budget"><div className="grid grid-cols-2 md:grid-cols-3 gap-3">{BUDGETS.map(([l, a, b]) => <Link key={l} className="tile" to={`/cars?min=${a}${b < 1e5 ? `&max=${b}` : ''}`}>{l}</Link>)}</div></Section>
      <Section title="Browse by category"><div className="grid grid-cols-2 md:grid-cols-5 gap-3">{CATEGORIES.map(([l]) => <Link key={l} className="tile" to={`/cars?category=${encodeURIComponent(l)}`}>{l}</Link>)}</div></Section>
      <Section title="Popular SUVs" to="/cars?category=SUVs"><Grid cars={pick(['hyundai-creta','mahindra-scorpio-n','kia-seltos','tata-nexon'])}/></Section>
      <Section title="Family favourites" sub="Room for six or more"><Grid cars={row(c => c.seats.some(s => s >= 7) && c.body === 'MUV/MPV')}/></Section>
      <Section title="Ultra-luxury collection" to="/cars?category=Supercars"><Grid cars={pick(['rolls-royce-phantom','ferrari-purosangue','lamborghini-revuelto','bentley-continental-gt'])}/></Section>
      {recent.length > 0 && <Section title="Recently viewed"><Grid cars={pick(recent.slice(0, 4))}/></Section>}
    </>
  );
}

function BrandTiles() {
  return <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">{BRANDS.map(b => <Link key={b.name} className="tile" to={`/brand/${encodeURIComponent(b.name)}`}>{b.name}<span className="block text-[11px] text-neutral-500">{CARS.filter(c => c.brand === b.name).length} models</span></Link>)}</div>;
}
export const Brands = () => <Section title="Manufacturers" sub="Passenger-car brands in India"><BrandTiles/></Section>;

export function BrandPage() {
  const { name } = useParams();
  const brand = BRANDS.find(b => b.name === name);
  if (!brand) return <NotFound/>;
  const cars = CARS.filter(c => c.brand === brand.name);
  return (
    <Section title={brand.name} sub={`${brand.tier} · ${cars.length} models listed`}>
      {(brand.hike || brand.note) && <p className="notice mb-6">{brand.hike} {brand.note}</p>}
      <p className="mb-6 text-sm"><a className="link" href={brand.site} target="_blank" rel="noreferrer">Official {brand.name} website ↗</a></p>
      {cars.length ? <Grid cars={cars}/> : <p className="text-neutral-400">No models currently listed for this brand.</p>}
    </Section>
  );
}

export function Listing() {
  const [p, setP] = useSearchParams();
  const get = (k: string) => p.get(k) ?? '';
  const set = (k: string, v: string) => setP(prev => { const n = new URLSearchParams(prev); if (v) n.set(k, v); else n.delete(k); return n; }, { replace: true });
  const q = get('q').toLowerCase().trim(), min = +get('min') || 0, max = +get('max') || 0, sort = get('sort') || 'price-asc';
  const cat = CATEGORIES.find(c => c[0] === get('category'));
  let list = CARS.filter(c =>
    (!q || full(c).toLowerCase().includes(q)) &&
    (!get('brand') || c.brand === get('brand')) &&
    (!get('fuel') || has(c, get('fuel'))) &&
    (!get('trans') || (c.trans as string[]).includes(get('trans'))) &&
    (!get('body') || c.body === get('body')) &&
    (!get('seats') || (get('seats') === '7' ? c.seats.some(s => s >= 7) : c.seats.includes(+get('seats')))) &&
    (!cat || cat[1](c)) &&
    (!min || (c.max != null && c.max >= min)) && (!max || (c.min != null && c.min <= max)));
  if (sort === 'latest') list = list.filter(c => c.launched);
  list = [...list].sort((a, b) => sort === 'az' ? full(a).localeCompare(full(b)) : sort === 'za' ? full(b).localeCompare(full(a))
    : sort === 'price-desc' ? (b.min ?? -1) - (a.min ?? -1) : (a.min ?? 1e9) - (b.min ?? 1e9));
  const sel = (k: string, label: string, opts: (string | [string, string])[]) => (
    <Field label={label}><select className="input" value={get(k)} onChange={e => set(k, e.target.value)}><option value="">Any</option>
      {opts.map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}</select></Field>);
  return (
    <Section title="The showroom" sub={`${list.length} of ${CARS.length} models`}>
      <div className="panel grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <Field label="Search"><input className="input" value={get('q')} placeholder="Model or brand" onChange={e => set('q', e.target.value)}/></Field>
        {sel('brand', 'Manufacturer', BRANDS.map(b => b.name))}
        <Field label="Min price (₹ lakh)"><input className="input" type="number" min="0" value={get('min')} onChange={e => set('min', e.target.value)}/></Field>
        <Field label="Max price (₹ lakh)"><input className="input" type="number" min="0" value={get('max')} onChange={e => set('max', e.target.value)}/></Field>
        {sel('fuel', 'Fuel / powertrain', ['Petrol','Diesel','CNG','Electric','Hybrid'])}
        {sel('trans', 'Transmission', ['Manual','Automatic'])}
        {sel('body', 'Body type', ['Hatchback','Sedan','Compact SUV','SUV','MUV/MPV','Coupé','Convertible','Pickup'])}
        {sel('seats', 'Seats', [['2','2'],['4','4'],['5','5'],['6','6'],['7','7 or more']])}
        {sel('category', 'Category', CATEGORIES.map(c => c[0]))}
        <Field label="Sort"><select className="input" value={sort} onChange={e => set('sort', e.target.value)}>
          <option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="az">Name: A–Z</option><option value="za">Name: Z–A</option><option value="latest">Latest launches only</option></select></Field>
        <button className="btn-ghost self-end" onClick={() => setP({})}>Clear filters</button>
      </div>
      {list.length ? <Grid cars={list}/> : <div className="panel text-center py-16"><p className="font-serif text-2xl">No cars match those filters.</p><p className="text-neutral-400 mt-2">Try a wider price range or fewer filters.</p><button className="btn mt-4" onClick={() => setP({})}>Show all cars</button></div>}
      <p className="text-xs text-neutral-500 mt-6">Fuel, transmission and seating are indicative. A price filter hides models whose price is not verified.</p>
    </Section>
  );
}

type Img = { src: string; caption: string; interior: boolean };
function Gallery({ car }: { car: Car }) {
  const [imgs, setImgs] = useState<Img[] | null>(null);
  const [tab, setTab] = useState<'Exterior'|'Interior'>('Exterior');
  const [i, setI] = useState(0);
  useEffect(() => {
    setImgs(null); setI(0); setTab('Exterior');
    let on = true;
    fetch(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(car.wiki.replace(/ /g, '_'))}`)
      .then(r => r.ok ? r.json() : { items: [] }).then(j => {
        const out: Img[] = (j.items ?? []).filter((m: any) => m.type === 'image' && m.srcset?.length && /\.jpe?g$/i.test(m.title)).map((m: any) => {
          const caption = m.caption?.text ?? m.title.replace(/^File:|\.\w+$/g, '');
          return { src: 'https:' + m.srcset[m.srcset.length - 1].src, caption, interior: /interior|dashboard|cockpit|cabin/i.test(caption + m.title) };
        });
        if (on) setImgs(out);
      }).catch(() => on && setImgs([]));
    return () => { on = false; };
  }, [car.wiki]);
  const shown = (imgs ?? []).filter(m => m.interior === (tab === 'Interior')).slice(0, 12);
  const cur = shown[Math.min(i, shown.length - 1)];
  return (
    <div>
      <div className="flex gap-2 mb-3">{(['Exterior','Interior'] as const).map(t => <button key={t} className="chip" aria-pressed={tab === t} onClick={() => { setTab(t); setI(0); }}>{t}</button>)}</div>
      {cur ? <figure><img src={cur.src} alt={cur.caption} className="w-full aspect-[16/10] object-cover rounded-xl"/><figcaption className="text-xs text-neutral-500 mt-2">{cur.caption}</figcaption></figure>
        : tab === 'Exterior' ? <Photo title={car.wiki} alt={full(car)} eager className="aspect-[16/10] rounded-xl"/>
        : <div className="panel aspect-[16/10] flex items-center justify-center text-center text-neutral-400">{imgs == null ? 'Loading photos…' : 'No interior photo found. See the manufacturer’s gallery.'}</div>}
      {shown.length > 1 && <div className="flex gap-2 overflow-x-auto mt-3">{shown.map((m, n) => <button key={m.src} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`} className={`shrink-0 rounded border ${n === i ? 'border-[#c9a24a]' : 'border-transparent'}`}><img src={m.src} alt="" loading="lazy" className="h-16 w-24 object-cover rounded"/></button>)}</div>}
      <p className="text-[11px] text-neutral-500 mt-2">Photos load from <a className="link" target="_blank" rel="noreferrer" href={`https://en.wikipedia.org/wiki/${encodeURIComponent(car.wiki.replace(/ /g, '_'))}`}>Wikipedia / Wikimedia Commons</a> (see each file for credit and licence). They may show another generation or market version.</p>
    </div>
  );
}

const rivals = (car: Car) => CARS.filter(c => c.id !== car.id && c.body === car.body && c.min != null && car.min != null)
  .sort((a, b) => Math.abs(Math.log(a.min! / car.min!)) - Math.abs(Math.log(b.min! / car.min!))).slice(0, 4);
function prosCons(c: Car) {
  const pros: string[] = [], cons: string[] = [];
  const b = BRANDS.find(x => x.name === c.brand)!;
  if (c.safety) pros.push(c.safety);
  if (c.fuels.length > 2) pros.push('Wide choice of powertrains');
  if (c.trans.includes('Automatic') && c.trans.includes('Manual')) pros.push('Manual and automatic options');
  if (c.seats.some(s => s >= 7)) pros.push('Seats seven or more in some versions');
  if (c.range) pros.push(`Claimed range ${c.range.replace(' (claimed)', '')}`);
  if (b.hike) cons.push(b.hike);
  if (!c.safety) cons.push('No crash-test rating verified for this listing');
  if (has(c, 'Electric')) cons.push('Check charging access at home and on your routes');
  if (c.min != null && c.max! / c.min > 1.7) cons.push('Large price gap between base and top versions');
  return { pros, cons };
}

export function Detail() {
  const car = byId(useParams().id ?? '');
  const [, setRecent] = useStore<string[]>('recent', []);
  useEffect(() => { if (car) { setRecent(r => [car.id, ...r.filter(x => x !== car.id)].slice(0, 8)); window.scrollTo(0, 0); } }, [car?.id]);
  return car ? <DetailBody car={car}/> : <NotFound/>;
}
function DetailBody({ car }: { car: Car }) {
  const t = useToggles(car);
  const [city] = useStore('city', 'Siliguri');
  const src = SOURCES[car.src], brand = BRANDS.find(b => b.name === car.brand)!;
  const specs: [string, string | undefined][] = [
    ['Body type', car.body], ['Fuel / powertrain*', car.fuels.join(', ')], ['Transmission*', car.trans.join(', ')], ['Seating*', car.seats.join(' / ')],
    ['Engine displacement*', car.cc ? `up to ${car.cc.toLocaleString('en-IN')} cc` : undefined], ['Power', car.power], ['Mileage (claimed)', car.mileage],
    ['Electric range', car.range], ['Battery capacity', car.battery], ['Boot space', car.boot], ['Crash-test rating', car.safety],
  ];
  const { pros, cons } = prosCons(car);
  const variants = car.min == null ? [] : car.min === car.max ? [['Listed price', car.min]] as const : [['Entry variant', car.min], ['Top variant', car.max!]] as const;
  return (
    <div className="wrap py-8 rise">
      <p className="text-sm text-neutral-500"><Link to="/cars">Showroom</Link> / <Link to={`/brand/${encodeURIComponent(car.brand)}`}>{car.brand}</Link></p>
      <div className="grid lg:grid-cols-5 gap-8 mt-4">
        <div className="lg:col-span-3"><Gallery car={car}/></div>
        <div className="lg:col-span-2">
          <p className="eyebrow">{car.brand}</p>
          <h1 className="font-serif text-4xl">{car.name}</h1>
          {car.launched && <p className="text-xs text-neutral-400">Launched: {car.launched}</p>}
          <p className="text-2xl gold-text mt-4">{priceRange(car)}</p>
          <p className="text-xs text-neutral-400">Ex-showroom, last checked 31 December 2026. {car.min != null && <>Source: <a className="link" href={src.url} target="_blank" rel="noreferrer">{src.label}</a> ({src.asOf}).</>}</p>
          {(brand.hike || brand.note) && <p className="notice mt-3">{brand.hike} {brand.note}</p>}
          {variants.length > 0 && <table className="table mt-4"><thead><tr><th>Variant</th><th>Ex-showroom</th><th>Est. on-road, {city}</th></tr></thead>
            <tbody>{variants.map(([l, v]) => <tr key={l}><td>{l}</td><td>{lakh(v)}</td><td>{inr(onRoad(v * 1e5, car, { city }).total)}</td></tr>)}</tbody></table>}
          <p className="text-[11px] text-neutral-500 mt-1">Full variant list and colours: <a className="link" href={brand.site} target="_blank" rel="noreferrer">{car.brand} website ↗</a></p>
          <div className="flex flex-wrap gap-2 mt-5">
            <button className="chip" aria-pressed={t.fav} onClick={t.toggleFav}>{t.fav ? '♥ Saved' : '♡ Save'}</button>
            <button className="chip" aria-pressed={t.inCmp} disabled={!t.inCmp && t.full} onClick={t.toggleCmp}>{t.inCmp ? '✓ Comparing' : '+ Compare'}</button>
            <Link className="btn" to={`/on-road?car=${car.id}`}>Price breakdown</Link>
            <Link className="btn-ghost" to={`/emi?price=${car.min != null ? car.min * 1e5 : ''}`}>EMI</Link>
            <Link className="btn-ghost" to={`/contact?car=${car.id}`}>Enquire</Link>
          </div>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="panel"><h2 className="h2">Specifications</h2><table className="table"><tbody>{specs.filter(s => s[1]).map(([k, v]) => <tr key={k}><td className="text-neutral-400">{k}</td><td>{v}</td></tr>)}</tbody></table>
          <p className="text-[11px] text-neutral-500 mt-2">* Indicative, not checked against a current brochure. Torque, ground clearance, wheelbase, airbags, colours, warranty and charging time are not verified, so they are not shown.</p></div>
        <div className="panel"><h2 className="h2">Pros & things to check</h2>
          <ul className="space-y-1 text-sm">{pros.map(x => <li key={x}>✓ {x}</li>)}{cons.map(x => <li key={x} className="text-neutral-400">– {x}</li>)}</ul>
          <p className="text-[11px] text-neutral-500 mt-3">Generated from the listed data; not a road test.</p></div>
      </div>
      {rivals(car).length > 0 && <div className="mt-10"><h2 className="h2">Competing vehicles</h2><Grid cars={rivals(car)}/></div>}
    </div>
  );
}

const Picker = ({ value, onChange, label = 'Select car', filter = () => true }: { value: string; onChange: (v: string) => void; label?: string; filter?: (c: Car) => boolean }) => (
  <Field label={label}><select className="input" value={value} onChange={e => onChange(e.target.value)}><option value="">— choose —</option>
    {BRANDS.map(b => { const l = CARS.filter(c => c.brand === b.name && filter(c)); return l.length ? <optgroup key={b.name} label={b.name}>{l.map(c => <option key={c.id} value={c.id}>{b.name} {c.name}</option>)}</optgroup> : null; })}
  </select></Field>);

export function Compare() {
  const [ids, setIds] = useStore<string[]>('compare', []);
  const [city] = useStore('city', 'Siliguri');
  const [diffOnly, setDiff] = useState(false);
  const cars = pick(ids);
  const nv = 'Not verified';
  const rows: [string, (c: Car) => string][] = [
    ['Ex-showroom price', priceRange], ['Est. on-road (from), ' + city, c => c.min != null ? inr(onRoad(c.min * 1e5, c, { city }).total) : nv],
    ['Engine displacement*', c => c.cc ? `${c.cc} cc` : c.fuels.join() === 'Electric' ? 'Not applicable' : nv],
    ['Horsepower', c => c.power ?? nv], ['Torque', () => nv], ['Mileage (claimed)', c => c.mileage ?? (c.fuels.join() === 'Electric' ? 'Not applicable' : nv)],
    ['Electric range', c => c.range ?? (has(c, 'Electric') ? nv : 'Not applicable')], ['Transmission*', c => c.trans.join(', ')], ['Fuel*', c => c.fuels.join(', ')],
    ['Ground clearance', () => nv], ['Boot space', c => c.boot ?? nv], ['Seating*', c => c.seats.join(' / ')], ['Safety rating', c => c.safety ?? nv], ['Warranty', () => nv],
  ];
  return (
    <Section title="Compare cars" sub="Up to three vehicles. Differences are highlighted in gold.">
      <div className="grid sm:grid-cols-3 gap-3 mb-6">{[0, 1, 2].map(n => <Picker key={n} label={`Car ${n + 1}`} value={cars[n]?.id ?? ''} filter={c => !ids.includes(c.id) || c.id === cars[n]?.id}
        onChange={v => setIds(prev => { const a = [...prev]; if (v) a[Math.min(n, a.length)] = v; else a.splice(n, 1); return a; })}/>)}</div>
      {cars.length < 2 ? <p className="panel text-center py-12 text-neutral-400">Choose at least two cars to compare.</p> : <>
        <div className="flex gap-4 mb-3 text-sm items-center"><label><input type="checkbox" checked={diffOnly} onChange={e => setDiff(e.target.checked)}/> Show differences only</label><button className="link" onClick={() => setIds([])}>Clear all</button></div>
        <div className="overflow-x-auto"><table className="table min-w-[560px]"><thead><tr><th/>{cars.map(c => <th key={c.id}><Photo title={c.wiki} alt={full(c)} className="aspect-[16/10] rounded-lg mb-2"/><Link to={`/car/${c.id}`}>{full(c)}</Link></th>)}</tr></thead>
          <tbody>{rows.map(([l, f]) => { const v = cars.map(f), diff = new Set(v).size > 1; return diffOnly && !diff ? null : <tr key={l} className={diff ? 'diff' : ''}><td className="text-neutral-400">{l}</td>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>; })}</tbody></table></div>
        <p className="text-[11px] text-neutral-500 mt-2">* Indicative. “Not verified” means we have no checked figure; ask the dealer.</p>
      </>}
    </Section>
  );
}

const Num = ({ label, value, set, step = 1000 }: { label: string; value: number; set: (n: number) => void; step?: number }) => (
  <Field label={label}><input className="input" type="number" min="0" step={step} value={Number.isFinite(value) ? value : ''} onChange={e => set(Math.max(0, +e.target.value))}/></Field>);
const Line = ({ k, v, big }: { k: string; v: string; big?: boolean }) => <div className={`flex justify-between gap-4 py-2 border-b border-white/10 ${big ? 'text-xl gold-text' : ''}`}><span>{k}</span><span className="text-right">{v}</span></div>;

export function Emi() {
  const [p] = useSearchParams();
  const [price, setPrice] = useState(+(p.get('price') || 1000000));
  const [down, setDown] = useState(Math.round((+(p.get('price') || 1000000)) * 0.2));
  const [rate, setRate] = useState(9);
  const [months, setMonths] = useState(60);
  const loan = Math.max(0, price - down);
  const r = emi(loan, rate, months);
  return (
    <Section title="EMI & finance calculator" sub="Standard reducing-balance formula">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="panel space-y-3">
          <Num label="Car price (₹)" value={price} set={setPrice}/>
          <Num label="Down payment (₹)" value={down} set={n => setDown(Math.min(n, price))}/>
          <Num label="Loan amount (₹)" value={loan} set={n => { setDown(Math.max(0, price - n)); if (n > price) setPrice(n); }}/>
          <Num label="Interest rate (% a year)" value={rate} set={setRate} step={0.05}/>
          <Field label={`Loan duration: ${months} months (${(months / 12).toFixed(1)} years)`}><input type="range" min="12" max="96" step="6" value={months} onChange={e => setMonths(+e.target.value)} className="w-full accent-[#c9a24a]"/></Field>
        </div>
        <div className="panel">
          <Line k="Monthly EMI" v={inr(r.emi)} big/><Line k="Loan amount" v={inr(loan)}/><Line k="Total interest payable" v={inr(r.interest)}/><Line k="Total repayment" v={inr(r.total)}/>
          <p className="notice mt-4">Estimate only. Actual bank rates, processing fees and loan eligibility vary with the lender and your credit profile.</p>
        </div>
      </div>
    </Section>
  );
}

export function OnRoadPage() {
  const [p] = useSearchParams();
  const [city, setCity] = useStore('city', 'Siliguri');
  const [id, setId] = useState(p.get('car') || 'maruti-suzuki-swift');
  const [variant, setVariant] = useState('min');
  const [custom, setCustom] = useState(0);
  const [ins, setIns] = useState(0);
  const [rate, setRate] = useState('');
  const [ev, setEv] = useState(false);
  const car = byId(id);
  const price = variant === 'custom' ? custom : ((variant === 'max' ? car?.max : car?.min) ?? 0) * 1e5;
  const info = CITIES[city] ?? CITIES.Other;
  const r = car && price > 0 ? onRoad(price, car, { city, insurance: ins, rate: rate === '' ? undefined : +rate, evWaiver: ev }) : null;
  return (
    <Section title="On-road price calculator" sub="An estimate, not a quotation">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="panel space-y-3">
          <Picker value={id} onChange={v => { setId(v); setVariant('min'); }}/>
          <Field label="Variant"><select className="input" value={variant} onChange={e => setVariant(e.target.value)}>
            <option value="min">Entry variant{car?.min != null ? ` – ${lakh(car.min)}` : ' (price not verified)'}</option>
            {car?.max != null && car.max !== car.min && <option value="max">Top variant – {lakh(car.max)}</option>}
            <option value="custom">Another variant – enter price</option></select></Field>
          {variant === 'custom' && <Num label="Ex-showroom price of your variant (₹)" value={custom} set={setCustom}/>}
          <Field label="City"><select className="input" value={city} onChange={e => setCity(e.target.value)}>{Object.keys(CITIES).map(c => <option key={c}>{c}</option>)}</select></Field>
          <Num label="Insurance quote (₹, optional; 0 = estimate)" value={ins} set={setIns}/>
          <Field label="Road-tax rate override (%)"><input className="input" type="number" min="0" max="30" value={rate} placeholder={info.state === 'West Bengal' ? 'West Bengal slab' : `${info.rate}% (placeholder)`} onChange={e => setRate(e.target.value)}/></Field>
          {info.state === 'West Bengal' && car?.fuels.join() === 'Electric' && <label className="block text-sm"><input type="checkbox" checked={ev} onChange={e => setEv(e.target.checked)}/> Apply EV road-tax and registration waiver (confirm with the RTO that it is still in force)</label>}
        </div>
        <div className="panel">
          {!r ? <p className="text-neutral-400 py-10 text-center">This price is not verified. Choose “Another variant” and enter the dealer’s ex-showroom price.</p> : <>
            <Line k="Ex-showroom price" v={inr(r.price)}/><Line k="Road tax (RTO)" v={inr(r.roadTax)}/><Line k="Registration fee" v={inr(r.registration)}/>
            <Line k={ins > 0 ? 'Insurance (your quote)' : 'Insurance (est. 4%)'} v={inr(r.insurance)}/><Line k="TCS 1% (above ₹10 lakh)" v={inr(r.tcs)}/><Line k="Plates, FASTag & handling (assumed)" v={inr(r.other)}/>
            <Line k={`Estimated on-road, ${city}`} v={inr(r.total)} big/></>}
          <div className="notice mt-4 space-y-1">
            {info.state === 'West Bengal'
              ? <p>West Bengal: lifetime tax taken as 10% or the engine-size minimum, whichever is higher, from <a className="link" target="_blank" rel="noreferrer" href="https://www.sbigeneral.in/blog/motor-insurance/rto/road-tax-in-west-bengal">SBI General’s schedule (19 Nov 2026)</a>. This is a secondary source; additional taxes or a different slab may apply.</p>
              : <p>The {info.state} rate is a rough placeholder that has not been verified. Enter the correct rate above.</p>}
            <p>GST is already inside ex-showroom prices. TCS is normally adjustable against income tax. Confirm every figure with a dealer.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Favourites() {
  const [favs] = useStore<string[]>('favs', []);
  const [recent] = useStore<string[]>('recent', []);
  return <>
    <Section title="Your favourites">{favs.length ? <Grid cars={pick(favs)}/> : <p className="text-neutral-400">Nothing saved yet. <Link className="link" to="/cars">Browse the showroom</Link>.</p>}</Section>
    {recent.length > 0 && <Section title="Recently viewed"><Grid cars={pick(recent)}/></Section>}
  </>;
}

export function Recommend() {
  const [budget, setBudget] = useState(12);
  const [seats, setSeats] = useState(5);
  const [fuel, setFuel] = useState('');
  const list = CARS.filter(c => c.min != null && c.min <= budget && c.seats.some(s => s >= seats) && (!fuel || has(c, fuel)))
    .sort((a, b) => Number(!!b.safety) - Number(!!a.safety) || b.min! - a.min!).slice(0, 8);
  return (
    <Section title="Recommended for your budget" sub="Crash-rated models first, then the closest to your budget">
      <div className="panel grid sm:grid-cols-3 gap-3 mb-8">
        <Num label="Ex-showroom budget (₹ lakh)" value={budget} set={setBudget} step={1}/>
        <Field label="Seats needed"><select className="input" value={seats} onChange={e => setSeats(+e.target.value)}>{[2,4,5,6,7].map(s => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Fuel"><select className="input" value={fuel} onChange={e => setFuel(e.target.value)}><option value="">Any</option>{['Petrol','Diesel','CNG','Electric','Hybrid'].map(f => <option key={f}>{f}</option>)}</select></Field>
      </div>
      {list.length ? <Grid cars={list}/> : <p className="text-neutral-400">No listed car fits. Try a higher budget.</p>}
    </Section>
  );
}

export function Contact() {
  const [p] = useSearchParams();
  const car = byId(p.get('car') ?? '');
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;
  const email = import.meta.env.VITE_CONTACT_EMAIL as string | undefined;
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined;
  const [status, setStatus] = useState('');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const text = `Enquiry for ARKO'S GARAGE\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nCar: ${data.get('car')}\n${data.get('message')}`;
    if (endpoint) {
      setStatus('Sending…');
      try { const r = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; setStatus('Thank you. Your enquiry has been sent.'); form.reset(); }
      catch { setStatus('Could not send. Please try again.'); }
    } else if (wa) { window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); setStatus('Press send in WhatsApp to complete your enquiry.'); }
    else if (email) { window.location.href = `mailto:${email}?subject=Car enquiry&body=${encodeURIComponent(text)}`; setStatus('Press send in your email app to complete your enquiry.'); }
    else setStatus('Online enquiries are not switched on yet, so nothing was sent.');
  };
  return (
    <Section title="Enquire" sub="ARKO'S GARAGE · Siliguri, West Bengal">
      <form onSubmit={submit} className="panel max-w-xl space-y-3">
        <Field label="Your name"><input className="input" name="name" required autoComplete="name"/></Field>
        <Field label="Phone"><input className="input" name="phone" required type="tel" pattern="[0-9+ ]{10,15}" autoComplete="tel"/></Field>
        <Field label="Car of interest"><input className="input" name="car" defaultValue={car ? full(car) : ''}/></Field>
        <Field label="Message"><textarea className="input" name="message" rows={4} required/></Field>
        <button className="btn">Send enquiry</button>
        <p role="status" className="text-sm text-[#d8b65c]">{status}</p>
      </form>
    </Section>
  );
}

export function About() {
  return <>
    <Section title="Data & sources" sub="Prices last checked 31 December 2026">
      <div className="panel text-sm space-y-2">
        <p>Prices are ex-showroom figures from the publications below, not a live feed. Many brands have announced increases from 1 January 2027. Confirm with an authorised dealer before buying.</p>
        <p>Fuel, transmission, seating and engine size are indicative. Coverage is model-level: entry and top prices, not every variant. Models marked “Price not verified” are listed without a figure.</p>
        <ul className="grid sm:grid-cols-2 gap-1">{Object.values(SOURCES).map(s => <li key={s.url}><a className="link" href={s.url} target="_blank" rel="noreferrer">{s.label}</a> <span className="text-neutral-500">({s.asOf})</span></li>)}</ul>
      </div>
    </Section>
    <Section title="Discontinued archive">{ARCHIVE.map(a => <p key={a.name} className="panel text-sm">{a.brand} {a.name} — {a.when}. <a className="link" href={a.url} target="_blank" rel="noreferrer">Source</a></p>)}</Section>
  </>;
}
export function NotFound() { return <div className="wrap py-32 text-center"><h1 className="font-serif text-4xl">Page not found</h1><Link className="btn mt-6 inline-block" to="/">Back to the showroom</Link></div>; }
