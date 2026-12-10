import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { heroContent, homepagePlanningLinks } from "@/content/home";

export function HeroSection() {
  return (
    <section className="surface-forest text-primary-foreground" aria-labelledby="hero-title">
      <Container size="wide" className="py-10 sm:py-14 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-accent">{heroContent.eyebrow}</p>
            <h1
              id="hero-title"
              className="mt-4 max-w-2xl font-heading text-display-xl font-semibold tracking-tight text-balance"
            >
              {heroContent.title.replace("\n", " ")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
              {heroContent.description}
            </p>
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Link href={heroContent.primaryCta.href} className={buttonVariants({ variant: "accent", size: "lg" })}>
                {heroContent.primaryCta.label}
              </Link>
              <Link
                href={heroContent.secondaryCta.href}
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary-foreground/40 px-6 text-base font-semibold hover:bg-primary-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {heroContent.secondaryCta.label}
              </Link>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-primary-foreground/80">{heroContent.highlight}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-primary-700 lg:aspect-[5/4]">
            <Image
              src={heroContent.image}
              alt="Microbrewery brewing equipment"
              fill
              priority
              fetchPriority="high"
              decoding="sync"
              quality={65}
              sizes="(min-width: 1280px) 584px, (min-width: 1024px) calc((100vw - 112px) / 2), (min-width: 768px) calc(100vw - 64px), calc(100vw - 48px)"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
      <div className="border-t border-primary-foreground/20">
        <Container size="wide">
          <nav aria-label="Brewery planning shortcuts">
            <ul className="grid gap-x-6 divide-y divide-primary-foreground/20 sm:grid-cols-3 sm:divide-y-0">
              {homepagePlanningLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex min-h-14 items-center py-3 text-sm font-semibold underline decoration-primary-foreground/45 underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </section>
  );
}
