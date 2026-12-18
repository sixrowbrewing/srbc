"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { calculateChillerLoad, createEquipmentRow, defaultCapacityAssumptions, validateCapacityAssumptions, validateEquipmentRow } from "./chiller-types";
import type { CapacityAssumptions, EquipmentRow } from "./chiller-types";

const numberFormat = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 });
const format = (value: number) => numberFormat.format(value);

function numberInputValue(value: number) {
  return Number.isFinite(value) ? value : "";
}

function Metric({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="p-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-3 font-heading text-3xl font-semibold tracking-tight">{value}</p>
      {detail && <p className="mt-2 text-sm text-muted-foreground">{detail}</p>}
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className="mb-2 block text-sm font-semibold text-muted-foreground">{children}</span>;
}

const fieldClass = "h-12 rounded-full border-2 border-border/70 bg-background px-5 text-base";

export function ChillerCalculator() {
  const [row, setRow] = useState<EquipmentRow>(() => createEquipmentRow(1));
  const [assumptions, setAssumptions] = useState<CapacityAssumptions>(defaultCapacityAssumptions);
  const valid = validateEquipmentRow(row) && validateCapacityAssumptions(assumptions);
  const result = useMemo(() => valid ? calculateChillerLoad(row, assumptions) : null, [assumptions, row, valid]);

  function updateRow(field: keyof Omit<EquipmentRow, "id">, rawValue: string) {
    const value = rawValue === "" ? Number.NaN : Number(rawValue);
    setRow((current) => ({ ...current, [field]: value }));
  }

  function updateAssumption(field: keyof CapacityAssumptions, rawValue: string) {
    const value = rawValue === "" ? Number.NaN : Number(rawValue);
    setAssumptions((current) => ({ ...current, [field]: value }));
  }

  function resetCalculator() {
    setRow(createEquipmentRow(1));
    setAssumptions(defaultCapacityAssumptions);
  }

  return (
    <section className="min-h-screen bg-background px-2 py-3 sm:px-3 md:py-4" aria-labelledby="calculator-heading">
      <div className="mx-auto max-w-5xl">
        <Card className="rounded-2xl border-border/80 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle id="calculator-heading" className="font-sans text-3xl font-semibold tracking-tight md:text-4xl">Brewery Chiller Sizing Calculator</CardTitle>
            <CardDescription className="mt-2 text-base">Six Row Brewing | Preliminary engineering tool</CardDescription>
          </CardHeader>
          <CardContent className="pt-5">
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <label><FieldLabel>Tank working volume (L)</FieldLabel><Input type="number" min="0.01" step="any" value={numberInputValue(row.volume)} onChange={(event) => updateRow("volume", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Total number of tanks</FieldLabel><Input type="number" min="1" step="1" value={numberInputValue(row.quantity)} onChange={(event) => updateRow("quantity", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Simultaneously cooling tanks</FieldLabel><Input type="number" min="1" step="1" value={numberInputValue(row.simultaneous)} onChange={(event) => updateRow("simultaneous", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Pull-down time (hours)</FieldLabel><Input type="number" min="0.01" step="any" value={numberInputValue(row.pullDownTime)} onChange={(event) => updateRow("pullDownTime", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Initial temperature (°C)</FieldLabel><Input type="number" step="any" value={numberInputValue(row.initialTemp)} onChange={(event) => updateRow("initialTemp", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Target temperature (°C)</FieldLabel><Input type="number" step="any" value={numberInputValue(row.targetTemp)} onChange={(event) => updateRow("targetTemp", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Additional heat load (kcal/hr)</FieldLabel><Input type="number" min="0" step="any" value={numberInputValue(assumptions.additionalHeatLoad)} onChange={(event) => updateAssumption("additionalHeatLoad", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
              <label><FieldLabel>Existing usable chiller capacity (TR)</FieldLabel><Input type="number" min="0" step="any" value={numberInputValue(assumptions.existingCapacityTr)} onChange={(event) => updateAssumption("existingCapacityTr", event.target.value)} aria-invalid={!valid} className={fieldClass} /></label>
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <div className="flex items-center justify-between gap-4 text-base font-semibold"><span>Design safety margin</span><span>{format(assumptions.safetyMargin)}%</span></div>
              <label className="mt-4 block"><span className="sr-only">Design safety margin</span><input type="range" min="0" max="40" step="1" value={numberInputValue(assumptions.safetyMargin)} onChange={(event) => updateAssumption("safetyMargin", event.target.value)} aria-label="Design safety margin" className="h-3 w-full cursor-pointer appearance-none rounded-full bg-muted accent-accent" /></label>
              <div className="mt-2 flex justify-between text-sm text-muted-foreground"><span>0%</span><span>20%</span><span>40%</span></div>
            </div>

            {!valid && <p className="mt-5 text-sm text-destructive">Use positive values, keep simultaneous tanks at or below total tanks, and make the initial temperature higher than the target.</p>}

            {result && <div className="mt-8 border-t border-border pt-7">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <Metric label="Installed tank volume" value={`${format(result.totalInstalledVolume)} L`} />
                <Metric label="Temperature difference" value={`${format(result.temperatureDifference)} °C`} />
                <Metric label="Base cooling load" value={format(result.totalCoolingLoad)} detail="kcal/hr" />
                <Metric label="Base refrigeration capacity" value={`${format(result.baseCapacityTr)} TR`} />
              </div>
              <div className="mt-8 border-t border-border pt-7">
                <p className="text-sm text-muted-foreground">Total design cooling capacity</p>
                <p className="mt-3 font-heading text-4xl font-semibold tracking-tight text-green-700">{format(result.designCapacityTr)} TR</p>
                <p className="mt-3 text-base text-muted-foreground">{format(result.designCapacityKw)} kW thermal cooling capacity</p>
                <div className="mt-6 rounded-xl bg-muted p-4"><p className="text-sm text-muted-foreground">Additional chiller capacity required</p><p className="mt-2 font-heading text-3xl font-semibold tracking-tight">{format(result.additionalCapacityTr)} TR</p></div>
              </div>
              <Button type="button" variant="outline" className="mt-6 w-full" onClick={resetCalculator}><RotateCcw className="h-4 w-4" aria-hidden /> Reset calculator</Button>
            </div>}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}


