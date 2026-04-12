import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpg";

const Footer = () => (
  <footer className="bg-foreground text-background py-16">
    <div className="max-w-7xl mx-auto px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="NeighborDrop" className="h-8 w-8 rounded-lg object-cover" />
            <h3 className="text-xl font-bold">NeighborDrop</h3>
          </div>
          <p className="text-sm opacity-70">Launch your neighborhood delivery network in minutes.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><a href="#features" className="hover:opacity-100 transition">Features</a></li>
            <li><a href="#pricing" className="hover:opacity-100 transition">Pricing</a></li>
            <li><a href="#how-it-works" className="hover:opacity-100 transition">How it Works</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><a href="#" className="hover:opacity-100 transition">About</a></li>
            <li><a href="#" className="hover:opacity-100 transition">Blog</a></li>
            <li><a href="#" className="hover:opacity-100 transition">Careers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Legal</h4>
          <ul className="space-y-2 text-sm opacity-70">
            <li><a href="#" className="hover:opacity-100 transition">Privacy</a></li>
            <li><a href="#" className="hover:opacity-100 transition">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-background/20 text-center text-sm opacity-60">
        © {new Date().getFullYear()} NeighborDrop. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
