import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { CtaSection } from "@/components/shared/cta-section";
import { PageHero } from "@/features/services/page-hero";
import { BlogSearchList } from "@/components/blog/blog-search-list";
import { buildMetadata } from "@/lib/seo";
import { sanityFetch } from "@/sanity/lib/fetch";
import { postsQuery } from "@/sanity/lib/queries";
import type { PostListItem } from "@/sanity/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Brewery & Beer Blog",
  description:
    "Guides on setting up a brewery in India — costs, licensing, equipment, beer styles, and craft brewing. Expert insights from Six Row Brewing Consulting.",
  path: "/blog",
  keywords: [
    "brewery blog India",
    "how to setup a brewery",
    "brewery license in India",
    "cost to setup a brewery",
    "how to brew beer",
    "types of beer",
    "craft brewery India",
  ],
});

// Statically rendered; refreshed on publish via /api/revalidate (tag "post").
export const revalidate = 3600;

export default async function BlogPage() {
  const posts = await sanityFetch<PostListItem[]>({
    query: postsQuery,
    // "category" so renaming/editing a category also revalidates this page.
    tags: ["post", "category"],
  });

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Brewery insights, beer guides & industry know-how"
        description="Practical articles on starting and scaling a brewery in India — covering cost, licensing, equipment, beer styles and craft brewing."
      />
      <section className="py-16 md:py-24" aria-label="Blog posts">
        <Container>
          <Link className="mb-8 block rounded-2xl border bg-card p-6 font-heading text-2xl font-semibold" href="/blog/lauter-tun-design-and-optimization">
            Lauter tun design and optimization
            <span className="mt-2 block font-sans text-base font-normal text-muted-foreground">Illustrated guide and sizing calculator →</span>
          </Link>
          {posts.length === 0 ? (
            <p className="text-center text-muted-foreground">
              No posts published yet. Check back soon.
            </p>
          ) : (
            <BlogSearchList posts={posts} />
          )}
        </Container>
      </section>
      <CtaSection
        title="Planning your own brewery?"
        description="Book a free 30-minute consultation and we'll help you map out the next steps."
      />
    </>
  );
}
