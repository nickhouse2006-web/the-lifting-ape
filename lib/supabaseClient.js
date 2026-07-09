import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export const GOALS = ["Build muscle", "Lose fat", "General fitness", "Athletic performance", "Rehab / mobility"];
export const EXP_LEVELS = ["Beginner", "Intermediate", "Advanced"];
export const STATUSES = ["lead", "active", "archived"];
export const PLANS = [
  {
    key: "starter", name: "Starter", freq: "1x / week", price: 160, per: "/mo · 4 sessions",
    desc: "Get your form right, build the habit, learn the program.",
    features: ["Custom program design", "Program updates every 4 weeks", "Monthly written check-in", "No nutrition coaching"],
    stripeLink: "https://buy.stripe.com/test_eVq4grdxD4Ya3gW5T0eME00",
  },
  {
    key: "growth", name: "Growth", freq: "2x / week", price: 300, per: "/mo · 8 sessions",
    desc: "The standard for real progress. Most clients land here.", featured: true,
    features: ["Custom program design", "Program updates every 2-3 weeks", "Bi-weekly check-in", "Text support for form/exercise questions", "No nutrition coaching"],
    stripeLink: "https://buy.stripe.com/test_3cIbITgJPaiu2cSepweME01",
  },
  {
    key: "pro", name: "Pro", freq: "3x / week + nutrition coaching", price: 400, per: "/mo",
    desc: "Full accountability — training, custom nutrition plan, weekly check-ins.",
    features: ["Custom program design", "Weekly program updates", "Weekly check-in", "Priority text support, same-day response", "Custom nutrition plan included"],
    stripeLink: "https://buy.stripe.com/test_6oU28j9hnfCO7xca9geME02",
  },
];
export const planName = (key) => PLANS.find((p) => p.key === key)?.name || "Unsure";
