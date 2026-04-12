import { Store, Package, Bike, BarChart3, Users, MapPin } from "lucide-react";

const features = [
  { icon: Store, title: "Add Local Shops", description: "Onboard your favorite neighborhood stores in minutes with a simple setup flow." },
  { icon: Package, title: "Easy Ordering", description: "Customers browse shops, add to cart, and checkout seamlessly." },
  { icon: Bike, title: "Community Riders", description: "Neighbors deliver to neighbors — earn extra income while helping the community." },
  { icon: MapPin, title: "Delivery Zones", description: "Set custom delivery areas to keep things hyper-local and efficient." },
  { icon: Users, title: "Team Management", description: "Manage shops, riders, and customers all from one clean dashboard." },
  { icon: BarChart3, title: "Analytics", description: "Track orders, revenue, and rider activity with real-time insights." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Everything you need to run local delivery</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            NeighborDrop gives you all the tools to create, manage, and scale your community delivery network.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="bg-card rounded-2xl p-6 shadow-sm border hover:shadow-md transition group">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition">
                <f.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{f.title}</h3>
              <p className="text-sm mt-2 text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
