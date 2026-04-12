import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpg";

const Footer = () => (
  <footer className="bg-[hsl(220,15%,93%)] text-foreground py-16">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <img src={logo} alt="NeighborDrop" className="h-10 w-auto mb-3" />
          <p className="text-sm text-muted-foreground">Launch your neighborhood delivery network in minutes.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-foreground transition">Features</a></li>
            <li><a href="#pricing" className="hover:text-foreground transition">Pricing</a></li>
            <li><a href="#how-it-works" className="hover:text-foreground transition">How it Works</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition">About</a></li>
            <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
            <li><a href="#" className="hover:text-foreground transition">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-foreground/10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} NeighborDrop. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
