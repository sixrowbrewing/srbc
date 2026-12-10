import { groq } from "next-sanity";

// Shared fields for the listing and article detail.
const postFields = groq`
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  "categories": categories[]->{title, "slug": slug.current}
`;

// All published posts, newest first (for the /blog listing).
export const postsQuery = groq`
  *[_type == "post" && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc, _id asc) {
    ${postFields},
    coverImage{asset, alt, crop, hotspot}
  }
`;

// A single post by slug (for /blog/[slug]).
export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    ${postFields},
    coverImage{..., "lqip": asset->metadata.lqip},
    "author": author->{name, image},
    body,
    seo
  }
`;

// Just the slugs — for generateStaticParams and the sitemap.
export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current) && publishedAt <= now()]{
    "slug": slug.current,
    publishedAt
  }
`;
