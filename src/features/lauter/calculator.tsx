"use client";

import { useState } from "react";

const fields = [
  ["False bottom diameter (mm)", "1200"],
  ["Dry grist (kg)", "125"],
  ["Slot width (mm)", "0.7"],
  ["Wire width (mm)", "5"],
  ["Initial flow rate (L/min)", "3.4"],
  ["Final flow rate (L/min)", "13.6"],
  ["Pre-boil volume to collect (L)", "550"],
  ["Target loading (kg/m²)", "175"],
];

function calculate(values: string[]) {
  const [diameter, mass, slot, wire, initial, final, volume, target] = values.map(Number);
  if (!values.every(v => Number.isFinite(+v) && +v > 0)) return null;
  const area = Math.PI * (diameter / 2000) ** 2;
  const fraction = slot / (slot + wire);
  const results = [
    area, mass / area, area * target, 2000 * Math.sqrt(mass / (Math.PI * target)),
    fraction * 100, area * fraction, initial / area, final / area,
    volume / ((initial + final) / 2),
  ];
  return results.every(n => Number.isFinite(n) && n > 0) ? results : null;
}

const metrics = [
  ["Filtration area", "m²", 3], ["Actual grist loading", "kg/m²", 1],
  ["Grist capacity at target", "kg", 1], ["Required tun diameter", "mm", 0],
  ["Open area", "%", 2], ["Theoretical slot area", "m²", 4],
  ["Initial wort velocity", "mm/min", 2], ["Final wort velocity", "mm/min", 2],
  ["Estimated collection time", "min", 1],
] as const;

function LoadingScale({ loading }: { loading: number }) {
  return (
    <div className="my-5 px-3" aria-hidden="true">
      <div className="relative pt-6">
        <span className="absolute top-0 -translate-x-1/2 text-lg leading-none" style={{left: Math.min(100, loading/3) + "%"}}>▼</span>
        <div className="flex h-6">
          {["#b9c6d4","#a0c6ac","#44a378","#e3b653","#db8062"].map((color,i) =>
            <span key={color} style={{background:color,flex:[100,50,30,20,100][i]}}/>)}
        </div>
        <div className="relative mt-2 h-6 text-xs sm:text-base">
          {[0,100,150,200,250,300].map(n => <span key={n} className="absolute -translate-x-1/2" style={{left:n/3+"%"}}>{n}</span>)}
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{loading > 300 && "Above displayed range. "}Illustrative loading bands in kg/m². Check your supplier’s operating range.</p>
    </div>
  );
}

export function LauterCalculator() {
  const defaults = fields.map(([, value]) => value);
  const [values, setValues] = useState(defaults);
  const results = calculate(values);
  function update(index: number, value: string) {
    setValues(current => current.map((v,j) => j === index ? value : v));
  }
  function metricsRow(from: number, to: number) {
    if (!results) return null;
    return <dl className="grid grid-cols-2 gap-5" aria-live="polite">
      {metrics.slice(from,to).map(([label,unit,digits], offset) => {
        const n = results[from + offset];
        const color = from + offset === 1 && n > +values[7] ? "text-amber-800" : "text-primary";
        return <div key={label} className={label === "Estimated collection time" ? "col-span-2 border-t pt-4" : ""}>
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className={`mt-2 break-words text-xl font-semibold sm:text-3xl ${color}`}>
            {n < 0.5 * 10 ** -digits ? "< " + 10 ** -digits : n.toLocaleString("en-US", {maximumFractionDigits: digits})} {unit}
          </dd>
        </div>;
      })}
    </dl>;
  }
  return (
    <section id="calculator" className="my-10 scroll-mt-28 rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Lauter Tun Sizing Calculator</h2>
      <p className="mt-2 text-sm text-muted-foreground">Six Row Brewing | Wedge-wire screens · <a href="#measure" className="underline">How to measure widths and flow</a></p>
      <div className="my-6 grid gap-4 sm:grid-cols-2">
        {fields.slice(0,7).map(([label], i) => (
          <label key={label} className="text-sm font-semibold text-muted-foreground">
            {label}
            <input type="number" step="any" min="0"
              className="mt-1 block h-12 w-full rounded-full border bg-background px-5 text-base font-normal text-foreground focus:ring-2 focus:ring-primary"
              value={values[i]} onChange={e => update(i,e.target.value)}
              aria-invalid={!(+values[i] > 0)} />
          </label>
        ))}
      </div>
      {results ? <>{metricsRow(0,2)}<LoadingScale loading={results[1]} /></> :
        <p role="alert">Enter positive numbers in all fields.</p>}
      <div className="my-5 border-y py-5">
        <div className="flex items-center justify-between gap-2 text-sm font-semibold">
          <label htmlFor="loading-slider">Target loading</label>
          <div><input type="number" aria-label={fields[7][0]} className="w-20 rounded-lg border p-1 text-right" min="0" step="any" value={values[7]} onChange={e=>update(7,e.target.value)}/> kg/m²</div>
        </div>
        <input id="loading-slider" type="range" min="50" max="300" step="1" value={values[7] || 50} onChange={e=>update(7,e.target.value)} className="my-4 block h-6 w-full cursor-pointer accent-primary"/>
        {metricsRow(2,4)}
      </div>
      {metricsRow(4,9)}
      <p className="my-4 text-sm leading-6 text-muted-foreground">Target loading sets the comparison diameter and grist capacity. Collection time assumes a steady change in flow and excludes recirculation, pauses and grain removal.</p>
      <button className="h-11 w-full rounded-full border text-sm font-semibold hover:bg-muted" onClick={() => setValues(defaults)}>Reset calculator</button>
    </section>
  );
}
