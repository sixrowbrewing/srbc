"use client";

import { useState } from "react";

const fields = [
  ["Effective diameter (mm)", "1200"],
  ["Dry grist (kg)", "125"],
  ["Slot width (mm)", "0.7"],
  ["Wire width (mm)", "5"],
  ["Pre-boil volume (L)", "550"],
  ["Target collection time (min)", "75"],
];
const defaults = fields.map(([, value]) => value);

// Kühbeck, Table 2, commercial tuns A–F only. Volume is collected wort in hL.
const runs = [
  ["A", 210.5, 18.10, 192, 128],
  ["B", 179.2, 63.62, 676, 150],
  ["C", 136.5, 12.80, 110, 102],
  ["D", 183.4, 9.49, 118, 106],
  ["E", 198.6, 66.48, 750, 137],
  ["F", 218.3, 22.90, 315, 129],
] as const;
const samples = runs.map(([id, loading, area, volume, minutes]) => ({
  id, loading, area, volume, minutes, velocity: volume * 100 / (area * minutes),
})).sort((a,b) => a.velocity - b.velocity);
const low = samples[0].velocity;
const high = samples[samples.length - 1].velocity;
const loads = samples.map(row => row.loading);
const minLoad = Math.min(...loads);
const maxLoad = Math.max(...loads);

function calculate(values: string[]) {
  const [diameter, mass, slot, wire, volume, minutes] = values.map(Number);
  if (!values.every(v => Number.isFinite(+v) && +v > 0)) return null;
  const area = Math.PI * (diameter / 2000) ** 2;
  const fraction = slot / (slot + wire);
  const flow = volume / minutes;
  const velocity = flow / area;
  const result = {
    area, loading: mass / area, open: fraction * 100, slotArea: area * fraction,
    flow, velocity, specific: velocity * 0.6,
  };
  return Object.values(result).every(n => Number.isFinite(n) && n > 0) ? result : null;
}

function fmt(n: number, digits = 2) {
  return n < 0.5 * 10 ** -digits || n >= 1e6 ? n.toExponential(2) : n.toFixed(digits);
}

function Benchmark({ velocity, loading }: { velocity: number; loading: number }) {
  const x = (v: number) => 20 + Math.min(v, 15) * 20;
  const position = velocity < low ? "below" : velocity > high ? "above" : "within";
  return (
    <figure className="mt-5 rounded-2xl bg-[#f2f6f1] p-4 text-[#183e33] sm:p-6">
      <h3 className="font-semibold">Average wort velocity (mm/min)</h3>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span className="font-semibold text-[#994412]">▼ Your plan {fmt(velocity)}</span>
        <span>● Six industrial tuns · {fmt(low)}–{fmt(high)}</span>
      </div>
      <svg viewBox="0 0 340 81" className="mx-auto block w-full max-w-xl" aria-hidden="true">
        <rect x="20" y="28" width="300" height="14" rx="7" fill="#dde5dd"/>
        <rect x={x(low)} y="28" width={x(high)-x(low)} height="14" fill="#9bc6ac"/>
        {samples.map(({id,velocity:v},i) =>
          <circle key={id} cx={x(v)} cy={i === 3 ? 31 : i === 2 ? 39 : 35} r="3" fill="#174b39" stroke="white"/>)}
        <path transform={`translate(${x(velocity)} 0)`} d="M-6 10H6L0 20Z M0 19V46" fill="#994412" stroke="#994412" strokeWidth="2"/>
        {[0,3,6,9,12,15].map(n => <text key={n} x={x(n)} y="63" textAnchor="middle" fontSize="11" fill="currentColor">{n}</text>)}
      </svg>
      <figcaption className="space-y-2 text-sm leading-6">
        <p>Your required average is <strong>{position} the observed range</strong>. {velocity > 15 && "The marker stops at 15 mm/min. "}These observations describe six installations and do not establish operating limits.</p>
        <p>Your grist loading of {fmt(loading,1)} kg/m² is {loading < minLoad ? "below" : loading > maxLoad ? "above" : "within"} the study range of {minLoad}–{maxLoad} kg/m². Check the plan against your own pressure and clarity records.</p>
        <p>Source — <a className="underline" href="https://mediatum.ub.tum.de/download/619244/619244.pdf#page=136">Florian Kühbeck, TUM Weihenstephan, Table 2 (PDF)</a>. Averages calculated from first and weak wort collection.</p>
      </figcaption>
      <details className="mt-3 border-t border-black/10 pt-3 text-sm">
        <summary className="cursor-pointer font-semibold">View the six brewery calculations</summary>
        <div className="overflow-x-auto">
          <table className="mt-3 w-full text-right text-xs tabular-nums sm:text-sm [&_td]:p-1 [&_th]:p-1">
            <thead><tr>{["Tun","kg/m²","m²","hL","min","mm/min"].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{samples.map(row => <tr key={row.id} className="border-t border-black/10">
              <th scope="row">{row.id}</th><td>{row.loading}</td><td>{fmt(row.area)}</td><td>{row.volume}</td><td>{row.minutes}</td><td>{fmt(row.velocity)}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <p className="mt-2">Average velocity = collected hL × 100 ÷ effective m² ÷ minutes. The mash filter and pilot plant are excluded.</p>
      </details>
    </figure>
  );
}

export function LauterCalculator() {
  const [values, setValues] = useState(defaults);
  const result = calculate(values);
  return (
    <section id="calculator" className="my-10 scroll-mt-28 rounded-2xl border bg-card p-4 shadow-sm sm:p-7">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Lauter Tun Sizing and Runoff Planning Calculator</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Enter the litres you need from the tun and the time available to collect them. Exclude vorlauf and grain removal. <a href="#measure" className="underline">How to measure the screen</a></p>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {fields.map(([label], i) => (
          <label key={label} className="min-w-0 text-sm font-semibold text-muted-foreground">
            {label}
            <input type="number" step="any" min="0" required
              className="mt-1 block h-12 w-full rounded-full border bg-background px-5 text-base font-normal text-foreground focus:ring-2 focus:ring-primary"
              value={values[i]} onChange={e => {
                const value = e.target.value;
                setValues(current => current.map((old,j) => i === j ? value : old));
              }} aria-invalid={!(+values[i] > 0)} />
          </label>
        ))}
      </div>
      {result ? <>
        <dl aria-live="polite" className="grid grid-cols-2 gap-4 border-t pt-5">
          {[
            ["Required average flow", fmt(result.flow), "L/min"],
            ["Average wort velocity", fmt(result.velocity), "mm/min"],
            ["Specific runoff rate", fmt(result.specific), "hL/m²/h"],
            ["Grist loading", fmt(result.loading,1), "kg/m²"],
            ["Filtration area", fmt(result.area,3), "m²"],
            ["Open area", fmt(result.open) + "%", "("+fmt(result.slotArea,4)+" m²)"],
          ].map(([label,value,unit]) => <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 break-words text-xl font-semibold text-primary sm:text-2xl">{value} <span className="whitespace-nowrap text-sm font-medium">{unit}</span></dd>
          </div>)}
        </dl>
        <Benchmark velocity={result.velocity} loading={result.loading}/>
      </> : <p role="alert">Enter a positive, finite number in each field.</p>}
      <button className="mt-5 h-11 w-full rounded-full border text-sm font-semibold hover:bg-muted" onClick={() => setValues(defaults)}>Reset calculator</button>
    </section>
  );
}
