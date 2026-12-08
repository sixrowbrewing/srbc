import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { BeerCostCalculator } from "@/features/tools/beer-cost-calculator";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Draught Beer Cost Calculator for 330 mL and 500 mL Glasses",
  description: "Compare draught yield, beer waste cost and profit loss for 330 mL and 500 mL glasses.",
  path: "/tools/beer-cost-calculator",
});

export default function BeerCostPage() {
  return (
    <Container size="wide" className="py-12 text-center md:py-20">
      <Link href="/tools" className="text-sm font-semibold text-primary underline underline-offset-4">All brewing tools</Link>
      <h1 className="mt-4 font-heading text-display-xl font-semibold tracking-tight">Draught beer cost calculator</h1>
      <div className="mx-auto mt-4 max-w-3xl space-y-2 text-muted-foreground">
        <p className="text-balance text-lg leading-relaxed">
          Compare 330 mL and 500 mL glasses side by side. Enter the amount of liquid beer you lose with each pour.
        </p>
        <p className="text-sm leading-relaxed">The starting values match the worked example below.</p>
      </div>
      <section className="mt-8" aria-label="Beer cost calculator" aria-describedby="beer-cost-note">
        <BeerCostCalculator />
        <p id="beer-cost-note" className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Glass counts are theoretical. Enter a selling price to see the estimated profit loss. The currency selector changes the display without converting amounts.
        </p>
      </section>
      <section className="mx-auto mt-12 max-w-3xl space-y-4 leading-relaxed" aria-labelledby="calculation-method">
        <h2 id="calculation-method" className="scroll-mt-28 font-heading text-2xl font-semibold">How the estimate works</h2>
        <p>Start with a 50 L keg costing ₹6,000, or ₹120 per litre. Assume 30 mL of beer is wasted with each pour and you use 20 kegs per month.</p>
        <ol className="list-inside list-decimal space-y-4 marker:font-semibold marker:tabular-nums">
          <li className="border-b border-border pb-4">
            <p className="inline font-semibold">Convert the keg volume and find the unit cost.</p>
            <p className="mt-1 text-pretty text-muted-foreground">50 L × 1,000 = 50,000 mL. ₹6,000 ÷ 50,000 mL = ₹0.12 per mL.</p>
          </li>
          <li className="border-b border-border pb-4">
            <p className="inline font-semibold">Find the theoretical glasses per keg without waste.</p>
            <p className="mt-1 text-pretty text-muted-foreground">Divide 50,000 mL by the liquid served. For 330 mL, that gives 151.52 glasses. For 500 mL, it gives 100.00 glasses.</p>
          </li>
          <li className="border-b border-border pb-4">
            <p className="inline font-semibold">Add the wasted beer to each pour.</p>
            <p className="mt-1 text-pretty text-muted-foreground">A 330 mL glass uses 330 + 30 = 360 mL, giving 50,000 ÷ 360 = 138.89 glasses. A 500 mL glass uses 500 + 30 = 530 mL, giving 50,000 ÷ 530 = 94.34 glasses.</p>
          </li>
          <li className="border-b border-border pb-4">
            <p className="inline font-semibold">Calculate the cost of beer wasted per keg.</p>
            <p className="mt-1 text-pretty text-muted-foreground">Subtract glasses with waste from glasses without waste, then multiply by the serving size and ₹0.12 per mL. For 330 mL, (151.52 − 138.89) × 330 × ₹0.12 ≈ ₹500.00. For 500 mL, (100.00 − 94.34) × 500 × ₹0.12 ≈ ₹339.62. The calculator keeps the full precision until the final display.</p>
          </li>
          <li className="border-b border-border pb-4">
            <p className="inline font-semibold">Scale the waste cost to a month and year.</p>
            <p className="mt-1 text-pretty text-muted-foreground">At 20 kegs per month, the 330 mL scenario costs ₹10,000.00 per month and ₹1,20,000.00 per year. The 500 mL scenario costs ₹6,792.45 per month and ₹81,509.43 per year. Each scenario assumes all 20 kegs are served in that glass size.</p>
          </li>
          <li className="border-b border-border pb-4">
            <p className="inline font-semibold">Estimate the lost gross profit if a selling price is entered.</p>
            <p className="mt-1 text-pretty text-muted-foreground">Multiply the lost glass count by the selling price, then subtract the cost of beer wasted. At ₹200 for a 330 mL glass, the estimate is ₹2,025.25 per keg. At ₹300 for a 500 mL glass, it is ₹1,358.49 per keg. This assumes you could sell the additional pours.</p>
          </li>
        </ol>
        <h3 className="pt-3 font-heading text-xl font-semibold">What is keg yield?</h3>
        <p>Keg yield is the share of beer in the keg that ends up in customers’ glasses. To calculate it, divide the litres served by the litres in the keg and multiply by 100.</p>
        <p>With a 330 mL serving and 30 mL of waste, every 360 mL taken from the keg gives you 330 mL to sell. The estimated yield is 330 ÷ 360 × 100 = 91.67%. From a 50 L keg, that means about 45.83 L served and 4.17 L wasted.</p>
        <p>With a 500 mL serving and the same 30 mL of waste, the estimated yield is 500 ÷ 530 × 100 = 94.34%. That gives about 47.17 L served and 2.83 L wasted. The same waste per pour takes a smaller share of the larger pour.</p>
        <p>To measure actual yield, total the liquid volume served from a finished keg and divide it by the starting beer volume. That captures losses you might miss in a per-pour estimate, such as line clearing, samples, or beer left behind.</p>
        <p>Need help reducing draught losses? <Link href="/services/dispense" className="font-semibold text-primary underline underline-offset-4">Explore draught system consulting</Link>.</p>
      </section>
    </Container>
  );
}
