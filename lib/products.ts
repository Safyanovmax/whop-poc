export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: string;
  description: string;
  features: string[];
  planId: string;
  kind?: "subscription" | "donation";
};

export const products: Product[] = [
  {
    slug: "starter",
    name: "Member Pass",
    tagline: "Get into the server",
    price: "$5 · one-time",
    description:
      "The default way in. You get access to the main Orbit Discord and everything the community does day-to-day — chats, voice rooms, weekly events.",
    features: [
      "Instant access to the Orbit Discord",
      "All public text + voice channels",
      "Weekly community events and game nights",
      "Member-only meme + share channels",
      "Lifetime access — pay once, stay in",
    ],
    planId: "plan_wJUgwdw59xl8y",
  },
  {
    slug: "pro",
    name: "Insider Pass",
    tagline: "Everything in Member, plus the good stuff",
    price: "$10 · one-time",
    description:
      "For people who want the full Orbit experience. Private rooms, a glowing role, direct line to the mod team, and first dibs on everything we drop.",
    features: [
      "Everything in Member Pass",
      "Private #insider channels + voice rooms",
      "Glowing Insider role and custom name color",
      "Priority DM line to the mod team",
      "Early access to drops, collabs, and events",
      "AMAs with the Orbit founders",
      "2× entries on every community giveaway",
    ],
    planId: "plan_ofdCNK0qMxxV1",
  },
  {
    slug: "tip",
    name: "Tip the Mods",
    tagline: "Keep the lights on",
    price: "$1 · one-time",
    description:
      "A small thank-you that helps cover server costs and keeps the mod team caffeinated. No perks, no role, no catch — just good vibes.",
    features: [
      "One-time $1 payment",
      "Our genuine thanks in #announcements",
      "Warm fuzzy feelings",
    ],
    planId: "plan_Xj3cFE6ontNq2",
    kind: "donation",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
