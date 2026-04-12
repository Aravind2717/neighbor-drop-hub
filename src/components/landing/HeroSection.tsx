import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-secondary text-secondary-foreground mb-8 animate-fade-in">
            <span>🚲</span> Trusted by 200+ neighborhoods
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Delivery by your neighbors,
            <br />
            <span className="text-gradient-primary">for your neighborhood</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Set up a hyper-local delivery network with your community's favorite shops and trusted riders. Takes minutes, not months.
          </p>
          <div className="mt-10 flex gap-4 flex-wrap animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/auth?tab=signup">
              <Button size="lg" className="gradient-primary text-primary-foreground rounded-full px-8 shadow-lg hover:opacity-90 transition">
                Create Your Network →
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Learn More
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
