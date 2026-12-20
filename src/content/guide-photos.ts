import type { PostListItem } from "@/sanity/lib/types";

interface GuidePhoto {
  src: string;
  height: number;
  alt: string;
  author: string;
  file: string;
  license?: string;
}

const photos: Record<string, GuidePhoto> = {
  "microbrewery-setup-cost-mauritius": {
    src: "/guides/port-louis.jpg",
    height: 960,
    alt: "Port Louis city centre and harbour in Mauritius",
    author: "Ashok Prabhakaran",
    file: "Port_Louis%2C_Mauritius.jpg",
    license: "2.0",
  },
  "resort-brewery-feasibility-seychelles": {
    src: "/guides/praslin.jpg",
    height: 853,
    alt: "Beachfront villas at Le Domaine de la Réserve on Praslin, Seychelles",
    author: "Le Domaine de la Réserve",
    file: "General_hotel.jpg",
    license: "4.0",
  },
  "opening-a-microbrewery-in-kenya": {
    src: "/guides/nairobi.jpg",
    height: 854,
    alt: "Nairobi skyline seen from Gigiri, Kenya",
    author: "Daniel Case",
    file: "Nairobi_skyline_from_Gem_Hotel.jpg",
    license: "4.0",
  },
  "compare-brewery-equipment-quotes-east-africa": {
    src: "/guides/mombasa.jpg",
    height: 876,
    alt: "Cargo ships and container handling at the Port of Mombasa, Kenya",
    author: "Kenyan Ministry of East African Affairs, Commerce and Tourism",
    file: "2015_07_31_Mombasa_Port_JPEG_RESIZED_0006.jpg",
  },
  "sizing-a-brewery-for-a-fiji-resort": {
    src: "/guides/fiji.jpg",
    height: 853,
    alt: "Palm trees and beachfront seating at Shangri-La Fijian Resort, Fiji",
    author: "Maksym Kozlenko",
    file: "Shangri-La_Fijian_Resort_15.jpg",
    license: "4.0",
  },
};

// Let a new editorial upload supersede the shared design infographic.
export function guidePhoto(post: PostListItem): GuidePhoto | undefined {
  return post.coverImage?.asset?._ref === "image-4ea824746c5117b617b85f664c076cdc0e85d133-1536x1024-png"
    ? photos[post.slug]
    : undefined;
}
