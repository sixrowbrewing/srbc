import "server-only";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const configuredUrl = process.env.WHATSAPP_BUSINESS_URL?.trim();
  if (!configuredUrl) return null;

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    return null;
  }

  if (url.origin !== "https://wa.me" || url.username || url.password ||
      !/^\/(?:[1-9]\d{6,14}|message\/[A-Za-z0-9]+)\/?$/.test(url.pathname)) {
    return null;
  }

  return (
    <a
      href={url.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Six Row Brewing on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#075E54] px-4 py-2 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#064c44] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      WhatsApp
    </a>
  );
}
