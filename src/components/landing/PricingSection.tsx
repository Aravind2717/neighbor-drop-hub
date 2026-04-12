import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for trying out with a small neighborhood",
    features: ["1 community hub", "Up to 5 shops", "Up to 10 riders", "Basic analytics", "Email support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Growth",
    price: "$29",
    period: "/mo",
    description: "Scale your network across the neighborhood",
    features: ["Unlimited shops", "Unlimited riders", "Advanced analytics", "Priority support", "Custom delivery zones", "Rider payouts"],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large communities and multi-neighborhood networks",
    features: ["Multiple communities", "API access", "White-label options", "Dedicated account manager", "Custom integrations", "SLA guarantee"],
    cta: "Contact Us",
    featured: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">Start free, scale as your community grows</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${
                plan.featured
                  ? "gradient-primary text-primary-foreground shadow-xl scale-105 border-transparent"
                  : "bg-card shadow-sm"
              }`}
            >
              <h3 className={`text-xl font-bold ${plan.featured ? "" : "text-foreground"}`}>{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-sm opacity-80">{plan.period}</span>}
              </div>
              <p className={`mt-2 text-sm ${plan.featured ? "opacity-90" : "text-muted-foreground"}`}>{plan.description}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/auth?tab=signup" className="block mt-8">
                <Button
                  className={`w-full rounded-full ${
                    plan.featured
                      ? "bg-card text-foreground hover:bg-card/90"
                      : ""
                  }`}
                  variant={plan.featured ? "secondary" : "default"}
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
