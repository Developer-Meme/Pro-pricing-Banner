import { createFileRoute } from "@tanstack/react-router";
import { PricingCards } from "@/components/PricingCards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pricing — Simple plans for every team" },
      {
        name: "description",
        content: "Compare Hobby, Pro, and Enterprise plans. Start free and upgrade as you scale.",
      },
      { property: "og:title", content: "Pricing — Simple plans for every team" },
      {
        property: "og:description",
        content: "Compare Hobby, Pro, and Enterprise plans. Start free and upgrade as you scale.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <PricingCards />;
}
