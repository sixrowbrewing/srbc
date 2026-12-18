import type { Metadata } from "next";
import { ChillerCalculator } from "@/features/chiller/chiller-calculator";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Brewery Chiller Sizing Calculator",
  description: "Estimate brewery glycol chiller capacity from tank volumes, simultaneous cooling, pull-down time, heat load and an adjustable design safety margin.",
  path: "/brewery-chiller-calculator",
  keywords: [
    "brewery chiller sizing calculator",
    "glycol chiller capacity calculator",
    "fermentation tank cooling load",
    "brewery refrigeration capacity",
  ],
});

function CalculatorGuide() {
  return (
    <div className="mx-auto mt-8 max-w-5xl space-y-6 px-1 pb-10 text-sm leading-6 text-muted-foreground sm:px-0">
      <section aria-labelledby="how-to-use-heading" className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-7">
        <h2 id="how-to-use-heading" className="font-heading text-xl font-semibold text-foreground">How to use this calculator</h2>
        <p className="mt-3">Enter the working volume and total number of tanks, then enter how many tanks may pull down at the same time. Add the initial and target temperatures and the desired pull-down time. The calculator estimates the base cooling load and applies your safety margin to show the design chiller capacity.</p>
        <p className="mt-3">Use the additional heat-load and existing-capacity fields when you have known site loads or usable chiller capacity to include. If you do not have those figures yet, leave them at zero.</p>
      </section>

      <section aria-labelledby="safety-margin-heading" className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm sm:p-7">
        <h2 id="safety-margin-heading" className="font-heading text-xl font-semibold text-foreground">What does the safety margin mean?</h2>
        <p className="mt-3">The safety margin adds spare capacity above the calculated pull-down load. It helps allow for real-world variation such as glycol piping and pump heat, ambient conditions, heat entering through insulation, and changes in the brewing schedule.</p>
        <p className="mt-3">A 25% starting point is shown by default. Increase it when operating conditions are warmer or less predictable; use a lower value only when the installation and loads are well defined. Final chiller selection should always be checked against glycol supply temperature, glycol concentration, ambient temperature and the manufacturer&apos;s performance data.</p>
      </section>
    </div>
  );
}

export default function BreweryChillerCalculatorPage() {
  return (
    <>
      <ChillerCalculator />
      <CalculatorGuide />
    </>
  );
}


