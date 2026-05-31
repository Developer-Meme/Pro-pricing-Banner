import { useEffect, useState } from "react";
import { Check, Moon, Sun, Zap, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Tier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Hobby",
    price: "$0",
    period: "/mo",
    description: "Everything you need to start exploring.",
    features: ["1 project", "Community support", "Up to 1k requests", "Basic analytics"],
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$24",
    period: "/mo",
    description: "For growing teams that need more power.",
    features: [
      "Unlimited projects",
      "Priority support",
      "Up to 1M requests",
      "Advanced analytics",
      "Custom domains",
    ],
    cta: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored solutions with dedicated support.",
    features: [
      "Everything in Pro",
      "SLA & dedicated CSM",
      "SSO & SCIM",
      "Audit logs",
      "Custom contracts",
    ],
    cta: "Contact sales",
  },
];

export function PricingCards() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  return (
    <section className="min-h-screen bg-background px-6 py-20 transition-colors duration-500">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-start justify-between gap-6">
          <div className="animate-fade-in">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
              <Zap className="h-3 w-3 animate-pulse text-yellow-400 fill-yellow-400" />
              Simple pricing
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Pick the plan that fits
            </h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Start free, scale when you're ready. No hidden fees, cancel any time.
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            className="shrink-0"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              style={{ animationDelay: `${i * 100}ms`, animationFillMode: "backwards" }}
              className={cn(
                "group relative flex flex-col rounded-2xl bg-card p-8 animate-fade-in transition-all duration-300 hover:-translate-y-1",
                tier.popular
                  ? "border-2 border-primary shadow-xl shadow-primary/20 md:scale-105 z-10 hover:shadow-2xl hover:shadow-primary/30"
                  : "border border-border shadow-sm hover:shadow-md hover:border-foreground/20",
              )}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 animate-scale-in">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
                    <Flame className="h-3 w-3 animate-bounce text-orange-400 fill-orange-400" />
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="text-lg font-semibold text-card-foreground">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{tier.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-card-foreground">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                )}
              </div>

              <ul className="mt-6 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-card-foreground">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-110",
                        tier.popular
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex-1" />
              <Button
                variant={tier.popular ? "default" : "outline"}
                className="w-full transition-transform hover:scale-[1.02]"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground animate-fade-in">
          Banner crafted by{" "}
          <span className="font-semibold text-foreground">Victor Meme</span>
        </p>
      </div>
    </section>
  );
}
