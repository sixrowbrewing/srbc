import { PressureGuide, RunoffGraph, Troubleshooting, Vorlauf } from "@/features/lauter/operations";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { LauterCalculator } from "@/features/lauter/calculator";
import { GrainBeds } from "@/features/lauter/grain-beds";

export const metadata = buildMetadata({
  title: "Lauter Tun Design and Optimization | Grist Loading Calculator",
  description: "Measure false bottom area, compare grist loading and estimate wort runoff with a worked 5 hL brewing example and a lauter tun sizing calculator.",
  path: "/blog/lauter-tun-design-and-optimization",
});

const study = "https://www.scribd.com/document/687107198/Analysis-of-Carakale-Lautering-Practices-on-Differential-Pressure-v1-2-14Apr2020";

export default function LauterGuide() {
  return (
    <article className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:px-8">
      <header>
        <Link className="text-sm font-semibold text-primary underline" href="/tools">← Brewing Tools</Link>
        <h1 className="mt-6 font-heading text-4xl font-semibold leading-tight sm:text-5xl">Lauter tun design and optimization</h1>
        <p className="my-5 max-w-2xl text-lg leading-8">How much grist can your false bottom carry, and how quickly can you collect wort without compacting the bed? Start with the diameter, then check the flow against what happens on brew day.</p>
        <a href="#calculator" className="inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Use the sizing calculator ↓</a>
      </header>
      <figure className="my-8">
        <Image src="/lauter-tun-stierch.jpg" alt="Lauter tun at Anderson Valley Brewing Company in Boonville, California" width={4032} height={3024} sizes="(max-width: 900px) 100vw, 832px" priority className="w-full rounded-2xl" />
        <figcaption className="mt-2 text-sm text-muted-foreground">Anderson Valley Brewing Company, California. <a className="underline" href="https://commons.wikimedia.org/wiki/File:Anderson_Valley_Brewing_Company_-_November_2022_-_Sarah_Stierch_33.jpg">Photo by Sarah Stierch</a> · <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption>
      </figure>
      <div className="space-y-5 text-base leading-7 [&_h2]:pt-4 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:font-semibold">
        <h2>Measure the floor that supports the grain</h2>
        <p>During lautering, liquid passes through a bed of crushed malt. Husks help form the filter. The slotted false bottom supports that bed and allows wort to drain into the space below. Two different areas describe this same floor.</p>
        <figure className="rounded-2xl bg-[#f4f5ef] p-4">
          <svg viewBox="0 0 600 240" role="img" aria-label="Top view of a circular false bottom with a diameter across the centre, and a section showing wort draining through grain and slots." className="w-full text-[16px] font-semibold" fill="#193e31">
            <circle cx="135" cy="106" r="92" fill="#d1ded5" stroke="#193e31" strokeWidth="3"/>
            {Array.from({length: 13},(_,i) => {
              const y = (i-6)*12;
              const x = Math.sqrt(82**2-y**2);
              return <path key={i} d={`M${135-x} ${106+y}h${2*x}`} stroke="#648975" strokeWidth="4" strokeDasharray="17 5"/>;
            })}
            <path d="M43 106H227m-174 -6 -10 6 10 6m164 -12 10 6 -10 6" stroke="#193e31" strokeWidth="3" fill="none"/>
            <rect x="86" y="89" width="98" height="32" rx="8" fill="white"/>
            <text x="135" y="111" textAnchor="middle">1,200 mm</text>
            <text x="135" y="229" textAnchor="middle">Plan view</text>
            <path d="M305 23V184H560V23" fill="none" stroke="#193e31" strokeWidth="4"/>
            <path d="M307 46H558V181H307Z" fill="#f6d190"/>
            <path d="M307 80H558V139H307Z" fill="#aa6427"/>
            <path d="M307 144H558" stroke="#193e31" strokeWidth="9" strokeDasharray="21 5"/>
            <text x="433" y="68" textAnchor="middle">Wort</text>
            <text x="433" y="115" textAnchor="middle" fill="white">Grain bed</text>
            {[356,512].map(x=><path key={x} d={`M${x} 90v78m-7 -8 7 8 7 -8`} fill="none" stroke="white" strokeWidth="3"/>)}
            <path d="M433 183v18h72" fill="none" stroke="#193e31" strokeWidth="5"/>
            <text x="433" y="229" textAnchor="middle">Runoff below slots</text>
          </svg>
          <figcaption className="mt-2 text-sm">Measure across the centre of the active floor, inside the support ring. The slots are enlarged here for clarity.</figcaption>
        </figure>
        <p>For a circular floor, convert the diameter to metres. Plan area is <strong>π × diameter² ÷ 4</strong>. A 1.2 m floor gives 1.131 m². Ask the supplier for the active dimensions if blank panels or a central hub occupy a significant part of the floor.</p>
        <h2>What 125 kg looks like on a 5 hL system</h2>
        <p>Divide dry grist mass by the plan area. With 125 kg on 1.131 m², the loading is <strong>110.5 kg/m²</strong>. Using only the slots would give about 900 kg/m² and greatly overstate the load on the bed.</p>
        <p>For an equipment comparison, reverse the equation. Diameter in metres equals √(4 × grist mass ÷ (π × target loading)). At an illustrative 125 kg/m², the same recipe needs about 1,128 mm of active diameter. Check your lightest and heaviest recipes against the supplier’s proven range. A single loading target cannot account for crush, husk content or bed depth.</p>
        <p>Measure settled grain depth from the false bottom to the top of the solids. The liquid above the grain contributes to total mash depth. Treating that liquid as grain will exaggerate the distance wort travels through the filter.</p>
        <h2>What happens when grain loading is low?</h2>
        <GrainBeds />
        <p>On the same 1.2 m floor, cutting the grist from 125 kg to 80 kg drops loading from 110.5 to 70.7 kg/m². With a similar crush and packing, the bed will usually be shallower. Wort has a shorter path through the grain, so the pressure drop can be lower at the same flow. If the wort clears and extract recovery holds up, a lighter bed can work well.</p>
        <p>A <a className="underline" href="https://byo.com/articles/lautering-for-all-grain-brewers/">very shallow bed</a> can let fine particles pass through. You may spend longer recirculating to clear the wort. Uneven sparging can also wash some areas faster than others, leaving extract behind even when the kettle fills quickly.</p>
        <p>On a light brew, check that grain covers the whole floor evenly. Return wort gently during vorlauf, distribute sparge water across the bed and compare clarity, differential pressure and extract recovery with previous batches. Check the maker’s minimum bed depth. The target loading below is a comparison value, not a universal minimum.</p>
        <h2 id="measure" className="scroll-mt-28">How to measure a wedge-wire screen</h2>
        <figure className="rounded-2xl bg-[#f4f5ef] p-4">
          <svg viewBox="0 0 420 155" role="img" aria-label="Cross section of three wedge wires. Wire width spans one flat top. Slot width spans the clear gap between adjacent tops." className="w-full">
            {[20,155,290].map(x => <path key={x} d={`M${x} 64h110l-49 79h-12Z`} fill="#a9c3b5" stroke="#193e31" strokeWidth="2"/>)}
            <path d="M20 60V31m110 29V31M20 39H130m-102 -4 -8 4 8 4m94 -8 8 4 -8 4" fill="none" stroke="#193e31" strokeWidth="2"/>
            <path d="M265 60V31m25 29V31m-25 8h25m-34 -4 9 4 -9 4m43 -8 -9 4 9 4" fill="none" stroke="#a34c13" strokeWidth="2"/>
            <g fontSize="17" fontWeight="600" textAnchor="middle">
              <text x="75" y="21" fill="#193e31">Wire width</text>
              <text x="278" y="21" fill="#a34c13">Slot width</text>
            </g>
          </svg>
          <figcaption className="text-sm">Cross-section, enlarged for clarity. Measure the flat top of one wire and the clear gap beside it at the grain-facing surface. The gap widens underneath.</figcaption>
        </figure>
        <p><strong>Open area (%) = 100 × slot width ÷ (slot width + wire width).</strong> With a 0.7 mm gap and a 5 mm wire, the screen is 12.28% open. That gives about 0.1389 m² of openings on this floor before allowing for supports. This formula assumes evenly spaced parallel wires. It does not apply to punched plates.</p>
        <p>For flow, divide litres entering the kettle by elapsed minutes. Measure once just after recirculation ends and again near the end of collection, before throttling down. For example, 17 L and 68 L in separate five-minute intervals give 3.4 and 13.6 L/min.</p>
      </div>
      <LauterCalculator />
      <div className="space-y-5 leading-7 [&_h2]:pt-4 [&_h2]:font-heading [&_h2]:text-3xl [&_h2]:font-semibold [&_a]:underline">
        <h2 id="runoff" className="scroll-mt-28">From measured flow to wort velocity</h2>
        <p>A 1 mm layer over 1 m² holds 1 litre. Divide each flow rate in L/min by the full plan area in m² to get superficial wort velocity in mm/min. With 1.131 m², the two readings give 3.01 and 12.03 mm/min. Dividing by slot area instead would describe liquid moving through the openings.</p>
        <p>Suppose a 5 hL brew needs 550 L in the kettle before boiling. If flow rises evenly over time, the average is halfway between the two rates, about 8.5 L/min. Dividing 550 by that average gives <strong>64.7 minutes</strong>. Holding the initial rate for longer will extend collection. For a stepped schedule, multiply each rate by the minutes at that step and add the litres collected.</p>
        <RunoffGraph />
        <p>Carakale proposed starting near 18 L/min and finishing near 70 L/min on a 5.98 m² floor, roughly 3 and 12 mm/min. Increase the draw gradually as the wort thins, provided pressure and clarity remain stable. A larger tun needs more litres per minute to achieve the same velocity.</p>
        <h2>Why two time estimates can agree by chance</h2>
        <figure className="space-y-3 rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border">
          <div className="flex justify-between text-sm font-semibold"><span>Grist (kg/m²)</span><span>Case study time (min)</span></div>
          {[100,125,150,175,200,225,250,275,300].map(load => (
            <div key={load} className="flex items-center gap-3 text-sm tabular-nums">
              <span className="w-8">{load}</span><div className="flex-1"><div className="h-3 rounded-full bg-primary" style={{width: load / 3 + "%"}} /></div>
              <span className="w-12 text-right">{(load * 581 / 1000).toLocaleString("en-US",{maximumFractionDigits:1})}</span>
            </div>
          ))}
          <figcaption className="pt-2 text-sm text-muted-foreground">Illustrative relationship from the <a href={study}>Carakale lautering analysis</a>. Each bar uses 0.581 minutes per kg/m² of loading.</figcaption>
        </figure>
        <p>The study derived its factor from a 90-minute example at 155 kg/m². Applied to 110.5 kg/m², it gives 64.2 minutes. That is close to our collection estimate, but change the kettle target to 650 L and the calculator gives 76.5 minutes. The loading graph stays at 64.2. Use the graph to understand the case study and the calculator to test your collection plan.</p>
        <details className="rounded-2xl border p-4">
          <summary className="cursor-pointer font-semibold">Check the case study numbers before using them</summary>
          <p className="mt-3">Page 7 lists 1,324 kg on 5.98 m² for Blonde Ale. That gives 221.4 kg/m², while the table reports 209 kg/m². Applying the same factor to the calculated loading gives about 129 minutes instead of 121.</p>
          <p className="mt-3">Pages 10–11 suggest collecting about 3,000 L of first wort in 45 minutes before increasing flow. That requires an average of 66.7 L/min. Holding 18 L/min would collect only 810 L in 45 minutes and take about 167 minutes to collect 3,000 L. Check the volume at each stage against actual flow records.</p>
        </details>
        <Vorlauf />
        <h2 id="pressure" className="scroll-mt-28">Read pressure and flow together</h2>
        <p>Darcy’s law describes flow through a porous bed. In simplified form, pressure loss equals viscosity × bed depth × superficial velocity ÷ permeability, using consistent SI units. As a bed compacts, permeability falls. Trying to maintain flow can then increase the pressure difference further.</p>
        <PressureGuide />
        <figure className="rounded-2xl border bg-card p-5">
          <p className="mb-4 font-semibold">Reading a water column</p>
          <div className="flex items-end justify-around gap-2 text-center text-sm tabular-nums">
            {[25.4,50.8,101.6,203.2].map(mm => <div key={mm}>
              <strong>{(mm * 0.00980665).toFixed(2)}</strong>
              <div className="mx-auto my-2 w-7 rounded-t bg-[#397c83]" style={{height:mm * 0.6}}/>
              {mm}
            </div>)}
          </div>
          <figcaption className="mt-4 text-sm text-muted-foreground">Top values in kPa, bottom values in mm of water. A 101.6 mm difference is about 1 kPa. These are conversions, not alarm limits. A wort column requires the actual liquid density.</figcaption>
        </figure>
        <p>Check where your pressure taps sit. A measurement spanning the bed and screen includes resistance from both. Account for elevation and check the zero reading according to the instrument manual. If pressure rises as runoff slows, check the readings and outlet restrictions before changing the rake position. Follow the tun manufacturer’s pressure limits and recovery procedure.</p>
        <p>During sparging, match water addition to runoff and distribute it evenly. Carakale proposed keeping about 3 cm of liquid over the grain, starting the rakes high and raising them again if clarity deteriorated. Choose the cover depth and rake settings for your tun.</p>
        <Troubleshooting />
        <h2>What to record on the next brew</h2>
        <ol className="list-decimal space-y-3 pl-5">
          <li><strong>At milling</strong>, note the mill gap, flour content and condition of the husks. For a repeatable crush check, sieve a 100 g sample for the same time on each brew and weigh the retained fraction. Carakale proposed a No. 14 sieve for three minutes. Compare results with a successful batch of the same recipe.</li>
          <li><strong>During vorlauf</strong>, return wort gently across the bed. Record recirculation time separately because those litres never reach the kettle.</li>
          <li><strong>During collection</strong>, log elapsed time, kettle volume, pressure difference, temperature and gravity at consistent intervals. Match sparging to the chosen liquid level and watch for uneven flow.</li>
          <li><strong>After runoff</strong>, compare pressure and flow at the same collected volume across batches. A sudden fall in gravity alone cannot establish compaction. Check sparge distribution and sampling as well.</li>
        </ol>
        <p className="text-sm text-muted-foreground">Further reading: <a href={study}>Carakale lautering case study</a>, especially pages 6–11, and <cite>Handbook of Brewing</cite>, second edition, edited by Fergus G. Priest and Graham G. Stewart, on grist preparation and wort separation.</p>
        <p>Comparing brewhouse proposals? <Link href="/contact">Talk to Six Row Brewing</Link> about your recipe range, false bottom drawing and runoff records.</p>
        <a className="inline-block font-semibold" href="#calculator">Back to the calculator ↑</a>
      </div>
    </article>
  );
}

