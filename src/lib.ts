import { useEffect, useState } from 'react';
import type { Car } from './data/cars';

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const lakh = (l: number) => inr(l * 100000);
export const priceRange = (c: Car) => c.min == null ? 'Price not verified' : c.min === c.max ? lakh(c.min) : `${lakh(c.min)} – ${lakh(c.max!)}`;

export function emi(principal: number, annualRate: number, months: number) {
  if (principal <= 0 || months <= 0) return { emi: 0, total: 0, interest: 0 };
  const r = annualRate / 1200;
  const m = r === 0 ? principal / months : principal * r * (1 + r) ** months / ((1 + r) ** months - 1);
  return { emi: m, total: m * months, interest: m * months - principal };
}

export const CITIES: Record<string, { state: string; rate?: number }> = {
  Siliguri:{state:'West Bengal'}, Kolkata:{state:'West Bengal'}, Durgapur:{state:'West Bengal'}, Asansol:{state:'West Bengal'},
  Delhi:{state:'Delhi',rate:10}, Mumbai:{state:'Maharashtra',rate:12}, Bengaluru:{state:'Karnataka',rate:17}, Chennai:{state:'Tamil Nadu',rate:15},
  Hyderabad:{state:'Telangana',rate:17}, Guwahati:{state:'Assam',rate:10}, Patna:{state:'Bihar',rate:11}, Other:{state:'Other',rate:10},
};

// West Bengal private-car lifetime tax: 10% of value or a minimum by engine size, whichever is higher.
export function wbRoadTax(price: number, cc: number | null) {
  const floor = cc == null ? 0 : cc <= 900 ? 40000 : cc <= 1490 ? 55000 : cc <= 2000 ? 80000 : 100000;
  return Math.max(price * 0.10, floor);
}

export type OnRoadOpts = { city: string; insurance?: number; rate?: number; evWaiver?: boolean };
export function onRoad(price: number, car: Car, o: OnRoadOpts) {
  const info = CITIES[o.city] ?? CITIES.Other;
  const electric = car.fuels.length === 1 && car.fuels[0] === 'Electric';
  const waived = !!o.evWaiver && electric && info.state === 'West Bengal';
  const roadTax = waived ? 0 : o.rate != null ? price * o.rate / 100 : info.state === 'West Bengal' ? wbRoadTax(price, car.cc) : price * (info.rate ?? 10) / 100;
  const registration = waived ? 0 : 600;
  const insurance = o.insurance && o.insurance > 0 ? o.insurance : price * 0.04;
  const tcs = price > 1000000 ? price * 0.01 : 0;
  const other = 2000;
  return { price, roadTax, registration, insurance, tcs, other, total: price + roadTax + registration + insurance + tcs + other };
}

// localStorage-backed shared state (safe if storage is blocked)
const listeners = new Map<string, Set<() => void>>();
const mem = new Map<string, unknown>();
function read<T>(k: string, d: T): T {
  if (mem.has(k)) return mem.get(k) as T;
  let v = d;
  try { const s = localStorage.getItem('ag:' + k); if (s) v = JSON.parse(s); } catch { /* storage unavailable */ }
  mem.set(k, v); return v;
}
export function useStore<T>(k: string, d: T) {
  const [, tick] = useState(0);
  useEffect(() => {
    const f = () => tick(x => x + 1);
    if (!listeners.has(k)) listeners.set(k, new Set());
    listeners.get(k)!.add(f);
    return () => { listeners.get(k)!.delete(f); };
  }, [k]);
  const value = read(k, d);
  const set = (next: T | ((p: T) => T)) => {
    const v = typeof next === 'function' ? (next as (p: T) => T)(read(k, d)) : next;
    mem.set(k, v);
    try { localStorage.setItem('ag:' + k, JSON.stringify(v)); } catch { /* ignore */ }
    listeners.get(k)?.forEach(f => f());
  };
  return [value, set] as const;
}
