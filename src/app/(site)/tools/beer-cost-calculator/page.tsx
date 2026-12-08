import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { BeerCostCalculator } from "@/features/tools/beer-cost-calculator";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Draught Beer Cost Calculator for 330 mL and 500 mL Glasses",
  description: "Compare draught yield, beer waste cost and profit loss for 330 mL and 500 mL glasses using the McDantim Beer Cost worksheet method.",
  path: "/tools/beer-cost-calculator",
});

export default function BeerCostPage() {
  return (
    <Container size="wide" className="py-12 md:py-20">
      <Link href="/tools" className="text-sm font-semibold text-primary underline underline-offset-4">All brewing tools</Link>
      <h1 className="mt-4 font-heading text-display-xl font-semibold tracking-tight">Draught beer cost calculator</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Compare 330 mL and 500 mL glasses side by side. Enter the amount of liquid beer you lose with each pour. The starting values are the McDantim Beer Cost worksheet example, converted to metric.
      </p>
      <section className="mt-8" aria-label="Beer cost calculator"><BeerCostCalculator /></section>
      <section className="mt-12 max-w-3xl space-y-3" aria-labelledby="calculation-method">
        <h2 id="calculation-method" className="font-heading text-2xl font-semibold">How the estimate works</h2>
        <p>This tool follows the Beer Cost worksheet in McDantim’s Beverage Cost Analysis. It divides keg volume by the liquid served per glass, then divides it again by the liquid served plus waste per glass. The difference in glass counts drives the two cost estimates.</p>
        <p>Use the liquid volume actually served. Waste means beer discarded during pouring, including liquid lost to foaming. For in-house beer, enter the production cost of the filled keg. The workbook calculates profit loss as lost glasses multiplied by selling price, minus the cost of beer wasted. Use this as the workbook’s estimate. Its gas savings formulas are outside this beer-cost calculation.</p>
        <p>Need help reducing draught losses? <Link href="/services/dispense" className="font-semibold text-primary underline underline-offset-4">Explore draught system consulting</Link>.</p>
      </section>
    </Container>
  );
}
