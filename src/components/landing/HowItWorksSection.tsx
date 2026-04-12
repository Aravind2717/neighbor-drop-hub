const steps = [
  { num: "01", title: "Create Your Community", description: "Sign up, name your neighborhood hub, and set your delivery area on the map." },
  { num: "02", title: "Invite Shops & Riders", description: "Add local stores and recruit community riders to join your delivery network." },
  { num: "03", title: "Start Delivering", description: "Customers place orders, shops prepare them, riders deliver — all tracked in real-time." },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How it works</h2>
          <p className="mt-4 text-lg text-muted-foreground">Three simple steps to launch your delivery network</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((s) => (
            <div key={s.num} className="text-center">
              <div className="w-16 h-16 rounded-full gradient-primary text-primary-foreground text-2xl font-bold flex items-center justify-center mx-auto mb-6">
                {s.num}
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
