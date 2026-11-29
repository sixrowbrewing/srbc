import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { internationalGuides, internationalPath, findInternationalGuide } from "@/content/international-guides";
import { ContactForm } from "@/features/contact/contact-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "International Brewery Consulting",
  description: "Feasibility studies, equipment reviews and capacity planning for breweries, brewpubs and resorts outside India. Discuss your brewery project with SRBC.",
  path: internationalPath,
});

const services = [
  {
    title: "Feasibility study",
    description: "Estimate demand, installed costs, operating costs and break-even volume. Get a financial model with stated assumptions and a list of decisions to resolve before committing capital.",
  },
  {
    title: "Equipment review",
    description: "Compare supplier quotes on the same scope. Get a review of tank working volumes, installation exclusions, utility requirements and commissioning responsibilities.",
  },
  {
    title: "Capacity planning",
    description: "Turn weekly sales forecasts into a batch schedule, fermenter count and cold-room requirements. Plan for quiet and peak weeks and identify when extra tanks are needed.",
  },
];

export default async function InternationalConsultingPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string | string[] }>;
}) {
  const { source } = await searchParams;
  const guide = findInternationalGuide(typeof source === "string" ? source : undefined);

  return (
    <>
      <section className="surface-forest text-primary-foreground" aria-labelledby="international-title">
        <Container size="wide" className="py-20 md:py-28">
          <h1 id="international-title" className="max-w-4xl font-heading text-display-xl font-semibold tracking-tight text-primary-foreground text-balance">
            International brewery consulting
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            Plan a brewery, brewpub or resort brewery with support from Six Row Brewing Consulting in India.
            Test feasibility, compare equipment and size your plant before committing to a site or a supplier.
          </p>
          <Link href="#project-inquiry" className="mt-8 inline-flex rounded-md bg-accent px-5 py-3 font-semibold text-accent-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
            Discuss your project
          </Link>
        </Container>
      </section>
      <section className="py-16 md:py-24" aria-labelledby="consulting-scope">
        <Container size="wide">
          <h2 id="consulting-scope" className="font-heading text-3xl font-semibold">What we can help you plan</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {services.map(({ title, description }) => (
              <article key={title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
          <h3 className="mt-10 font-heading text-xl font-semibold">Remote and on-site support</h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            We can review forecasts, plans and supplier quotes remotely when you have enough project information.
            Site surveys, utility measurements and commissioning may require on-site support.
            We agree on the scope, travel and local specialist requirements before starting.
          </p>
        </Container>
      </section>
      <section className="border-y border-border bg-muted/40 py-16 md:py-20" aria-labelledby="project-guides">
        <Container size="wide">
          <h2 id="project-guides" className="font-heading text-3xl font-semibold">Brewery planning guides</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {internationalGuides.map(({ slug, title, summary }) => (
              <li key={slug} className="rounded-xl border border-border bg-card p-5">
                <Link href={`/blog/${slug}`} className="font-semibold text-primary underline underline-offset-4">{title}</Link>
                <p className="mt-2 text-muted-foreground">{summary}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section id="project-inquiry" className="scroll-mt-24 py-16 md:py-24" aria-labelledby="inquiry-heading">
        <Container size="wide" className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <h2 id="inquiry-heading" className="font-heading text-3xl font-semibold">Tell us about your brewery project</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Share where the project will be based, what you’re planning and the decision you need help with.
              An estimated volume and opening date are helpful if you have them.
            </p>
          </div>
          <ContactForm international guideSource={guide?.slug} />
        </Container>
      </section>
    </>
  );
}
