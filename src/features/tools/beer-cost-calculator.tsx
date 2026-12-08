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
  const [monthlyKegs, setMonthlyKegs] = useState("20");
  const [prices, setPrices] = useState(["", ""]);

  const litres = Number(kegLitres);
  const cost = Number(kegCost);
  const kegs = Number(monthlyKegs);
  const validKegs = monthlyKegs !== "" && Number.isFinite(kegs) && kegs >= 0;
  const validKeg = kegCost !== "" && kegLitres !== "" && cost >= 0 && litres > 0 &&
    Number.isFinite(cost) && Number.isFinite(litres) && Number.isFinite(litres * 1000);
  const money = new Intl.NumberFormat("en-IN", { style: "currency", currency });
  const percentage = new Intl.NumberFormat("en-IN", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const quantity = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 1 });

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-semibold">Keg and pour inputs</h2>
        <div className="space-y-5 rounded-2xl border border-border bg-card p-5 sm:p-7">
          <label className="block space-y-2"><span className="block text-sm font-medium">Currency</span>
            <select className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm" value={currency} onChange={(event) => {
              const selected = currencies.find((value) => value === event.target.value);
              if (selected) setCurrency(selected);
            }}>
              {currencies.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="block space-y-2"><span className="block text-sm font-medium">Total keg cost</span>
            <Input type="number" inputMode="decimal" min="0" step="any" value={kegCost} onChange={(event) => setKegCost(event.target.value)} />
            <span className="block text-sm text-muted-foreground">Enter the total cost of the beer in one keg. If you buy it by the litre, multiply the price per litre by the keg volume.</span>
          </label>
          <label className="block space-y-2"><span className="block text-sm font-medium">Beer in the keg (L)</span>
            <Input type="number" inputMode="decimal" min="0.001" step="any" value={kegLitres} onChange={(event) => setKegLitres(event.target.value)} />
          </label>
          <label className="block space-y-2"><span className="block text-sm font-medium">Kegs per month</span>
            <Input type="number" inputMode="decimal" min="0" step="any" value={monthlyKegs} onChange={(event) => setMonthlyKegs(event.target.value)} />
          </label>
          {servings.map((serving, index) => (
            <div key={serving} className="space-y-3">
            <label className="block space-y-2">
              <span className="block text-sm font-medium">Waste per {serving} mL pour (mL)</span>
              <Input type="number" inputMode="decimal" min="0" step="any" value={waste[index]} onChange={(event) => {
                const value = event.target.value;
                setWaste((previous) => previous.map((entry, position) => position === index ? value : entry));
              }} />
            </label>
            <label className="block space-y-2">
              <span className="block text-sm font-medium">Selling price per {serving} mL glass (optional)</span>
              <Input type="number" inputMode="decimal" min="0" step="any" value={prices[index]} onChange={(event) => {
                const value = event.target.value;
                setPrices((previous) => previous.map((entry, position) => position === index ? value : entry));
              }} />
            </label>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-4" aria-live="polite">
        <h2 className="font-heading text-2xl font-semibold">Beer cost summary</h2>
        {!validKeg && <p role="alert" className="text-sm text-destructive">Enter a non-negative keg cost and a keg volume greater than zero.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {servings.map((serving, index) => {
            const loss = Number(waste[index]);
            const valid = validKeg && waste[index] !== "" && loss >= 0 && Number.isFinite(serving + loss);
            const kegMl = litres * 1000;
            const glassesWithoutLoss = kegMl / serving;
            const volumePerPour = serving + loss;
            const glassesWithLoss = kegMl / volumePerPour;
            const kegYield = serving / volumePerPour;
            const lostGlasses = glassesWithoutLoss - glassesWithLoss;
            const lostBeerCost = lostGlasses * (cost / kegMl) * serving;
            const price = Number(prices[index]);
            const profitLoss = prices[index] !== "" && Number.isFinite(price) && price >= 0
              ? lostGlasses * price - lostBeerCost
              : null;
            const period = (amount: number | null, multiplier: number) =>
              amount === null || !Number.isFinite(amount * multiplier) ? "—" : money.format(amount * multiplier);
            const fitsKeg = kegMl >= volumePerPour;
            return (
              <section key={serving} aria-label={`${serving} mL glass results`} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-heading text-xl font-semibold">{serving} mL glass</h3>
                {valid && fitsKeg ? (
                  <>
                    <dl className="mt-4 space-y-3 text-sm">
                      {[
                        ["Glasses per keg without waste", quantity.format(glassesWithoutLoss)],
                        ["Glasses per keg with waste", quantity.format(glassesWithLoss)],
                        ["Estimated keg yield", percentage.format(kegYield)],
                        ["Cost of beer wasted per keg", period(lostBeerCost, 1)],
                        ["Cost of beer wasted per month", validKegs ? period(lostBeerCost, kegs) : "—"],
                        ["Cost of beer wasted per year", validKegs ? period(lostBeerCost, kegs * 12) : "—"],
                        ["Profit loss per keg", period(profitLoss, 1)],
                        ["Profit loss per month", validKegs ? period(profitLoss, kegs) : "—"],
                        ["Profit loss per year", validKegs ? period(profitLoss, kegs * 12) : "—"],
                      ].map(([label, value]) => (
                        <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,auto)] items-start gap-x-3 border-t border-border pt-3">
                          <dt className="text-muted-foreground">{label}</dt><dd className="min-w-0 break-words text-right font-medium tabular-nums">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : <p className="mt-3 text-sm text-muted-foreground">{valid ? "The keg cannot supply one full pour with this waste." : "Enter valid keg inputs and a non-negative waste amount."}</p>}
              </section>
            );
          })}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">Glass counts are theoretical. Enter a selling price to see the estimated profit loss. The currency selector changes the display without converting amounts.</p>
      </div>
    </div>
  );
}
