import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// PLACEHOLDER pricing — edit before sharing this site with real clients.
export const PLANS = [
  {
    key: "foundation",
    name: "Foundation",
    freq: "Monthly",
    price: 149,
    per: "/mo",
    desc: "Custom program built around your goals and schedule, updated monthly.",
    featured: false,
  },
  {
    key: "coached",
    name: "Coached",
    freq: "Monthly",
    price: 249,
    per: "/mo",
    desc: "Everything in Foundation, plus weekly check-ins and form review.",
    featured: true,
  },
  {
    key: "pro",
    name: "Pro",
    freq: "Monthly",
    price: 349,
    per: "/mo",
    desc: "Everything in Coached, plus full nutrition coaching and meal plans.",
    featured: false,
  },
];

export function planName(key) {
  return PLANS.find((p) => p.key === key)?.name || key || "—";
}

export const STATUSES = ["lead", "active", "paused", "churned"];
