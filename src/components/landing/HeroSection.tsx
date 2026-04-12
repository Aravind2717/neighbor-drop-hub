import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-illustration.jpg";

const HeroSection = () => {
  return (
    <section className="gradient-warm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-secondary text-secondary-foreground mb-8 animate-fade-in">
            <span>🚲</span> Trusted by 200+ neighborhoods
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Delivery by your neighbors,
            <br />
            <span className="text-gradient-primary">for your neighborhood</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Set up a hyper-local delivery network with your community's favorite shops and trusted riders. Takes minutes, not months.
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/auth?tab=signup">
              <Button size="lg" className="gradient-primary text-primary-foreground rounded-full px-8 shadow-lg hover:opacity-90 transition">
                Create Your Network →
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <img
            src={heroImg}
            alt="Neighborhood delivery network illustration"
            className="w-full rounded-2xl shadow-2xl"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
