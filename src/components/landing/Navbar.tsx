import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.jpg";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 lg:px-8 py-4 max-w-7xl mx-auto">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="NeighborDrop" className="h-9 w-9 rounded-lg object-cover" />
        <span className="text-xl font-bold text-foreground">NeighborDrop</span>
      </Link>

      <div className="hidden md:flex items-center gap-6">
        <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">Features</a>
        <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">How it Works</a>
        <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition">Pricing</a>
        <Link to="/auth">
          <Button variant="outline" size="sm">Log In</Button>
        </Link>
        <Link to="/auth?tab=signup">
          <Button size="sm">Get Started</Button>
        </Link>
      </div>

      <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {mobileOpen && (
        <div className="absolute top-16 left-0 right-0 bg-card border-b p-6 flex flex-col gap-4 md:hidden z-50">
          <a href="#features" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileOpen(false)}>How it Works</a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground" onClick={() => setMobileOpen(false)}>Pricing</a>
          <Link to="/auth" onClick={() => setMobileOpen(false)}>
            <Button variant="outline" className="w-full">Log In</Button>
          </Link>
          <Link to="/auth?tab=signup" onClick={() => setMobileOpen(false)}>
            <Button className="w-full">Get Started</Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
