import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo.jpg";

type UserRole = "admin" | "shop" | "rider" | "customer";

const AuthPage = () => {
  const [searchParams] = useSearchParams();
  const [isSignup, setIsSignup] = useState(searchParams.get("tab") === "signup");
  const [role, setRole] = useState<UserRole>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [community, setCommunity] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: isSignup ? "Account created!" : "Welcome back!", description: "Redirecting to dashboard..." });
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen gradient-warm flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img src={logo} alt="NeighborDrop" className="h-10 w-10 rounded-lg object-cover" />
            <h1 className="text-2xl font-bold text-foreground">NeighborDrop</h1>
          </div>
          <p className="text-muted-foreground">{isSignup ? "Create your account" : "Welcome back"}</p>
        </div>

        <div className="bg-card rounded-2xl shadow-lg border p-8">
          <div className="flex rounded-lg bg-muted p-1 mb-6">
            <button
              onClick={() => setIsSignup(false)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition ${!isSignup ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              Log In
            </button>
            <button
              onClick={() => setIsSignup(true)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition ${isSignup ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required />
              </div>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            </div>
            {isSignup && (
              <>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
                </div>
                <div>
                  <Label htmlFor="role">I am a...</Label>
                  <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Community Admin</SelectItem>
                      <SelectItem value="shop">Shop Owner</SelectItem>
                      <SelectItem value="rider">Rider</SelectItem>
                      <SelectItem value="customer">Customer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="community">Community / Location</Label>
                  <Input id="community" value={community} onChange={(e) => setCommunity(e.target.value)} placeholder="e.g. Maple Heights" />
                </div>
              </>
            )}
            <Button type="submit" className="w-full gradient-primary text-primary-foreground rounded-full">
              {isSignup ? "Create Account" : "Log In"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
