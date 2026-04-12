import { Link, useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BarChart3, Home, LogOut, Package, Store, Users, Bike, ShoppingCart, DollarSign, TrendingUp, Clock } from "lucide-react";
import logo from "@/assets/logo.jpg";

const StatCard = ({ label, value, icon: Icon, trend }: { label: string; value: string; icon: any; trend?: string }) => (
  <div className="bg-card rounded-2xl border p-6 shadow-sm">
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <Icon className="h-5 w-5 text-muted-foreground" />
    </div>
    <div className="text-2xl font-bold text-card-foreground">{value}</div>
    {trend && <p className="text-xs text-success mt-1">{trend}</p>}
  </div>
);

const OrderRow = ({ id, customer, shop, status, amount }: { id: string; customer: string; shop: string; status: string; amount: string }) => (
  <div className="flex items-center justify-between py-3 border-b last:border-0">
    <div>
      <p className="text-sm font-medium text-foreground">{customer}</p>
      <p className="text-xs text-muted-foreground">{shop} • {id}</p>
    </div>
    <div className="flex items-center gap-3">
      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
        status === "Delivered" ? "bg-success/10 text-success" :
        status === "In Transit" ? "bg-warning/10 text-warning" :
        "bg-secondary text-secondary-foreground"
      }`}>{status}</span>
      <span className="text-sm font-semibold">{amount}</span>
    </div>
  </div>
);

const AdminDashboard = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Community Dashboard</h1>
      <p className="text-muted-foreground">Maple Heights Network Overview</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Orders" value="1,284" icon={Package} trend="+12% this week" />
      <StatCard label="Active Shops" value="24" icon={Store} trend="+3 new" />
      <StatCard label="Active Riders" value="18" icon={Bike} />
      <StatCard label="Revenue" value="$12,450" icon={DollarSign} trend="+8%" />
    </div>
    <div className="bg-card rounded-2xl border p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-card-foreground">Recent Orders</h2>
      <OrderRow id="#1284" customer="Sarah M." shop="Oak Street Market" status="Delivered" amount="$24.50" />
      <OrderRow id="#1283" customer="James L." shop="Fresh Bake Co." status="In Transit" amount="$18.00" />
      <OrderRow id="#1282" customer="Maria G." shop="Green Grocer" status="Preparing" amount="$32.75" />
      <OrderRow id="#1281" customer="Tom W." shop="Oak Street Market" status="Delivered" amount="$15.20" />
    </div>
  </div>
);

const ShopDashboard = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Shop Dashboard</h1>
      <p className="text-muted-foreground">Oak Street Market</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <StatCard label="Today's Orders" value="12" icon={Package} />
      <StatCard label="Pending" value="3" icon={Clock} />
      <StatCard label="Today's Revenue" value="$284" icon={DollarSign} />
    </div>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-card rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">Active Orders</h2>
        <OrderRow id="#1283" customer="James L." shop="Sandwich Platter" status="Preparing" amount="$18.00" />
        <OrderRow id="#1285" customer="Amy R." shop="Grocery Bundle" status="Preparing" amount="$42.00" />
        <OrderRow id="#1286" customer="Kevin P." shop="Snack Box" status="In Transit" amount="$12.50" />
      </div>
      <div className="bg-card rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">Products</h2>
        {["Organic Apples", "Sourdough Bread", "Farm Eggs", "Local Honey"].map((p) => (
          <div key={p} className="flex items-center justify-between py-2 border-b last:border-0">
            <span className="text-sm text-foreground">{p}</span>
            <span className="text-xs px-2 py-1 bg-success/10 text-success rounded-full">In Stock</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const RiderDashboard = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Rider Dashboard</h1>
      <p className="text-muted-foreground">Welcome back, Alex!</p>
    </div>
    <div className="grid sm:grid-cols-3 gap-4">
      <StatCard label="Today's Deliveries" value="8" icon={Bike} />
      <StatCard label="Today's Earnings" value="$64" icon={DollarSign} />
      <StatCard label="Rating" value="4.9 ⭐" icon={TrendingUp} />
    </div>
    <div className="bg-card rounded-2xl border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-card-foreground">Available Deliveries</h2>
        <span className="text-xs px-3 py-1 bg-success/10 text-success rounded-full font-medium">🟢 Online</span>
      </div>
      {[
        { shop: "Fresh Bake Co.", dist: "0.8 mi", payout: "$6.50", items: "3 items" },
        { shop: "Green Grocer", dist: "1.2 mi", payout: "$8.00", items: "5 items" },
        { shop: "Oak Street Market", dist: "0.4 mi", payout: "$5.00", items: "2 items" },
      ].map((d) => (
        <div key={d.shop} className="flex items-center justify-between py-3 border-b last:border-0">
          <div>
            <p className="text-sm font-medium text-foreground">{d.shop}</p>
            <p className="text-xs text-muted-foreground">{d.dist} • {d.items}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-foreground">{d.payout}</span>
            <Button size="sm" className="gradient-primary text-primary-foreground rounded-full text-xs">Accept</Button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CustomerDashboard = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Browse Shops</h1>
      <p className="text-muted-foreground">Discover local stores in your neighborhood</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { name: "Oak Street Market", type: "Grocery", rating: "4.8", deliveryTime: "15-20 min", items: 42 },
        { name: "Fresh Bake Co.", type: "Bakery", rating: "4.9", deliveryTime: "20-30 min", items: 28 },
        { name: "Green Grocer", type: "Organic", rating: "4.7", deliveryTime: "10-15 min", items: 35 },
        { name: "Mama's Kitchen", type: "Prepared Food", rating: "4.9", deliveryTime: "25-35 min", items: 18 },
        { name: "Corner Pharmacy", type: "Health", rating: "4.6", deliveryTime: "15-20 min", items: 120 },
        { name: "Pet Paradise", type: "Pets", rating: "4.8", deliveryTime: "20-25 min", items: 55 },
      ].map((shop) => (
        <div key={shop.name} className="bg-card rounded-2xl border p-6 shadow-sm hover:shadow-md transition cursor-pointer group">
          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
            <Store className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition">{shop.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{shop.type} • {shop.items} items</p>
          <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
            <span>⭐ {shop.rating}</span>
            <span>🕐 {shop.deliveryTime}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="bg-card rounded-2xl border p-6 shadow-sm">
      <h2 className="text-lg font-semibold mb-4 text-card-foreground">My Orders</h2>
      <OrderRow id="#1284" customer="You" shop="Oak Street Market" status="Delivered" amount="$24.50" />
      <OrderRow id="#1280" customer="You" shop="Fresh Bake Co." status="In Transit" amount="$18.00" />
    </div>
  </div>
);

const roleConfig: Record<string, { label: string; icon: any; nav: { label: string; icon: any }[] }> = {
  admin: { label: "Admin", icon: Users, nav: [
    { label: "Overview", icon: Home },
    { label: "Shops", icon: Store },
    { label: "Riders", icon: Bike },
    { label: "Orders", icon: Package },
    { label: "Analytics", icon: BarChart3 },
  ]},
  shop: { label: "Shop", icon: Store, nav: [
    { label: "Overview", icon: Home },
    { label: "Products", icon: Package },
    { label: "Orders", icon: ShoppingCart },
    { label: "Analytics", icon: BarChart3 },
  ]},
  rider: { label: "Rider", icon: Bike, nav: [
    { label: "Overview", icon: Home },
    { label: "Deliveries", icon: Package },
    { label: "Earnings", icon: DollarSign },
  ]},
  customer: { label: "Customer", icon: Users, nav: [
    { label: "Shops", icon: Store },
    { label: "Orders", icon: ShoppingCart },
  ]},
};

const Dashboard = () => {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();
  const config = roleConfig[role || "customer"];
  if (!config) return <div>Invalid role</div>;

  const dashboards: Record<string, JSX.Element> = {
    admin: <AdminDashboard />,
    shop: <ShopDashboard />,
    rider: <RiderDashboard />,
    customer: <CustomerDashboard />,
  };

  return (
    <div className="min-h-screen bg-muted/30 flex">
      <aside className="hidden md:flex w-64 flex-col bg-card border-r p-6">
        <Link to="/" className="flex items-center gap-2 mb-8">
          <img src={logo} alt="NeighborDrop" className="h-8 w-8 rounded-lg object-cover" />
          <span className="text-lg font-bold text-foreground">NeighborDrop</span>
        </Link>
        <nav className="flex-1 space-y-1">
          {config.nav.map((item) => (
            <button key={item.label} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent/10 hover:text-foreground transition">
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <button onClick={() => navigate("/")} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent/10 transition">
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="md:hidden flex items-center justify-between mb-6">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="NeighborDrop" className="h-7 w-7 rounded-lg object-cover" />
            <span className="text-lg font-bold text-foreground">NeighborDrop</span>
          </Link>
          <span className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full font-medium">{config.label}</span>
        </div>
        {dashboards[role || "customer"]}
      </main>
    </div>
  );
};

export default Dashboard;
