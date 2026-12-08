"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";

const servings = [330, 500] as const;
const currencies = ["INR", "USD", "EUR", "GBP"] as const;

export function BeerCostCalculator() {
  const [kegCost, setKegCost] = useState("6000");
  const [kegLitres, setKegLitres] = useState("50");
  const [currency, setCurrency] = useState<(typeof currencies)[number]>("INR");
  const [waste, setWaste] = useState(["30", "30"]);

  const litres = Number(kegLitres);
  const cost = Number(kegCost);
  const validKeg = kegCost !== "" && kegLitres !== "" && cost >= 0 && litres > 0 &&
    Number.isFinite(cost) && Number.isFinite(litres) && Number.isFinite(litres * 1000);
  const money = new Intl.NumberFormat("en-IN", { style: "currency", currency });
  const quantity = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="space-y-5 rounded-2xl border border-border bg-card p-5 sm:p-7">
        <h2 className="font-heading text-2xl font-semibold">Keg and pour inputs</h2>
        <label className="block space-y-2"><span className="block text-sm font-medium">Currency</span>
          <select className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm" value={currency} onChange={(event) => {
            const selected = currencies.find((value) => value === event.target.value);
            if (selected) setCurrency(selected);
          }}>
            {currencies.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="block space-y-2"><span className="block text-sm font-medium">Beer cost per keg</span>
          <Input type="number" inputMode="decimal" min="0" step="any" value={kegCost} onChange={(event) => setKegCost(event.target.value)} />
        </label>
        <label className="block space-y-2"><span className="block text-sm font-medium">Beer in the keg (L)</span>
          <Input type="number" inputMode="decimal" min="0.001" step="any" value={kegLitres} onChange={(event) => setKegLitres(event.target.value)} />
        </label>
        {servings.map((serving, index) => (
          <label key={serving} className="block space-y-2">
            <span className="block text-sm font-medium">Waste per {serving} mL pour (mL)</span>
            <Input type="number" inputMode="decimal" min="0" step="any" value={waste[index]} onChange={(event) => {
              const value = event.target.value;
              setWaste((previous) => previous.map((entry, position) => position === index ? value : entry));
            }} />
          </label>
        ))}
      </div>
      <div className="space-y-4" aria-live="polite">
        <h2 className="font-heading text-2xl font-semibold">Cost per glass sold</h2>
        {!validKeg && <p role="alert" className="text-sm text-destructive">Enter a non-negative keg cost and a keg volume greater than zero.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {servings.map((serving, index) => {
            const loss = Number(waste[index]);
            const valid = validKeg && waste[index] !== "" && loss >= 0 && Number.isFinite(serving + loss);
            const glasses = litres * 1000 / (serving + loss);
            const baseline = cost * (serving / 1000) / litres;
            const extra = cost * (loss / 1000) / litres;
            const wastedCost = cost * (loss / (serving + loss));
            const fitsKeg = litres * 1000 >= serving + loss;
            return (
              <section key={serving} aria-label={`${serving} mL glass results`} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-heading text-xl font-semibold">{serving} mL glass</h3>
                {valid && fitsKeg ? (
                  <>
                    <p className="mt-3 text-3xl font-semibold tabular-nums text-primary">{money.format(baseline + extra)}</p>
                    <dl className="mt-4 space-y-3 text-sm">
                      {[
                        ["Cost with no waste", money.format(baseline)],
                        ["Extra cost per glass", money.format(extra)],
                        ["Estimated glasses per keg", quantity.format(glasses)],
                        ["Beer wasted per keg", money.format(wastedCost)],
                      ].map(([label, value]) => (
                        <div key={label} className="flex flex-wrap justify-between gap-x-3 border-t border-border pt-3">
                          <dt className="text-muted-foreground">{label}</dt><dd className="font-medium tabular-nums">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : <p className="mt-3 text-sm text-muted-foreground">{valid ? "The keg cannot supply one full pour with this waste." : "Enter valid keg inputs and a non-negative waste amount."}</p>}
              </section>
            );
          })}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">Glasses per keg is a theoretical average before rounding to whole servings. Currency selection changes the display and does not convert prices.</p>
      </div>
    </div>
  );
}
