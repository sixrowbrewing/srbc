import { guidePhoto } from "@/content/guide-photos";
import type { Metadata } from "next";
import type { BlogEntry } from "@/components/blog/post-card";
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
  const cmsPosts = await sanityFetch<PostListItem[]>({
    query: postsQuery,
    // "category" so renaming/editing a category also revalidates this page.
    tags: ["post", "category"],
  });

  const guide: BlogEntry = {
    _id: "local-lauter-tun-guide",
    slug: "lauter-tun-design-and-optimization",
    title: "Lauter Tun Design and Optimization",
    publishedAt: "2026-12-21T00:00:00Z",
    excerpt: "Calculate grist loading, check wort velocity and learn how to spot a compacting grain bed with our illustrated guide and sizing calculator.",
    localImage: {
      src: "/lauter-tun-stierch.jpg",
      alt: "Lauter tun at Anderson Valley Brewing Company, photographed by Sarah Stierch",
    },
    categories: [{ slug: "brewery-operations", title: "Brewery Operations" }],
  };
  const posts = [guide, ...cmsPosts.filter(post => post.slug !== guide.slug)]
    .map(post => {
      if ("localImage" in post) return post;
      const photo = guidePhoto(post);
      return photo ? { ...post, localImage: { src: photo.src, alt: photo.alt } } : post;
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Brewery insights, beer guides & industry know-how"
        description="Practical articles on starting and scaling a brewery in India — covering cost, licensing, equipment, beer styles and craft brewing."
      />
      <section className="py-16 md:py-24" aria-label="Blog posts">
        <Container>
          <BlogSearchList posts={posts} />
        </Container>
      </section>
      <CtaSection
        title="Planning your own brewery?"
        description="Book a free 30-minute consultation and we'll help you map out the next steps."
      />
    </>
  );
}
