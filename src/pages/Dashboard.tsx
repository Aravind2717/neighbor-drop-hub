import { Link, useParams, useNavigate, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { BarChart3, Home, LogOut, Package, Store, Users, Bike, ShoppingCart, DollarSign, TrendingUp, Database } from "lucide-react";
import { useAuth, AppRole } from "@/hooks/useAuth";
import { getAll, countRows, updateRecord } from "@/services/db";
import { useToast } from "@/hooks/use-toast";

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

const StatusBadge = ({ status }: { status: string }) => (
  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
    status === "delivered" ? "bg-success/10 text-success" :
    status === "in_transit" ? "bg-warning/10 text-warning" :
    "bg-secondary text-secondary-foreground"
  }`}>{status.replace("_", " ")}</span>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="text-center py-8 text-sm text-muted-foreground">{message}</div>
);

/* ─── Admin ─── */
const AdminDashboard = () => {
  const [stats, setStats] = useState({ orders: 0, shops: 0, riders: 0, revenue: 0 });
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [ordersCount, shopsCount, riderRoles, recentOrders] = await Promise.all([
          countRows("orders"),
          countRows("shops", { filters: [{ column: "active", op: "eq", value: true }] }),
          countRows("user_roles", { filters: [{ column: "role", op: "eq", value: "rider" }] }),
          getAll("orders", { orderBy: { column: "created_at", ascending: false }, limit: 5 }),
        ]);
        const revenue = recentOrders.reduce((s, o: any) => s + Number(o.total ?? 0), 0);
        setStats({ orders: ordersCount, shops: shopsCount, riders: riderRoles, revenue });
        setOrders(recentOrders);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Community Dashboard</h1>
          <p className="text-muted-foreground">Network overview</p>
        </div>
        <Link to="/admin/data">
          <Button variant="outline" className="rounded-full"><Database className="h-4 w-4 mr-2" /> Manage Data</Button>
        </Link>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Orders" value={loading ? "…" : String(stats.orders)} icon={Package} />
        <StatCard label="Active Shops" value={loading ? "…" : String(stats.shops)} icon={Store} />
        <StatCard label="Active Riders" value={loading ? "…" : String(stats.riders)} icon={Bike} />
        <StatCard label="Recent Revenue" value={loading ? "…" : `$${stats.revenue.toFixed(2)}`} icon={DollarSign} />
      </div>
      <div className="bg-card rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">Recent Orders</h2>
        {loading ? <EmptyState message="Loading..." /> : orders.length === 0 ? <EmptyState message="No orders yet." /> : orders.map((o) => (
          <div key={o.id} className="flex items-center justify-between py-3 border-b last:border-0">
            <div>
              <p className="text-sm font-medium text-foreground">Order #{o.id.slice(0, 8)}</p>
              <p className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={o.status} />
              <span className="text-sm font-semibold">${Number(o.total).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── Shop ─── */
const ShopDashboard = () => {
  const { user } = useAuth();
  const [shops, setShops] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const myShops = await getAll("shops", { filters: [{ column: "owner_id", op: "eq", value: user.id }] });
        setShops(myShops);
        if (myShops.length > 0) {
          const ids = myShops.map((s: any) => s.id);
          const [ords, prods] = await Promise.all([
            getAll("orders", { filters: [{ column: "shop_id", op: "in", value: `(${ids.join(",")})` }], orderBy: { column: "created_at", ascending: false }, limit: 10 }),
            getAll("products", { filters: [{ column: "shop_id", op: "in", value: `(${ids.join(",")})` }], limit: 10 }),
          ]);
          setOrders(ords);
          setProducts(prods);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const todaysRevenue = orders.reduce((s, o: any) => s + Number(o.total ?? 0), 0);
  const pending = orders.filter((o: any) => o.status === "pending" || o.status === "preparing").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Shop Dashboard</h1>
        <p className="text-muted-foreground">{shops[0]?.name ?? "Set up your first shop in Manage Data"}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="My Shops" value={loading ? "…" : String(shops.length)} icon={Store} />
        <StatCard label="Pending Orders" value={loading ? "…" : String(pending)} icon={Package} />
        <StatCard label="Order Revenue" value={loading ? "…" : `$${todaysRevenue.toFixed(2)}`} icon={DollarSign} />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl border p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4 text-card-foreground">Recent Orders</h2>
          {loading ? <EmptyState message="Loading..." /> : orders.length === 0 ? <EmptyState message="No orders yet." /> : orders.map((o) => (
            <div key={o.id} className="flex items-center justify-between py-3 border-b last:border-0">
              <div>
                <p className="text-sm font-medium text-foreground">#{o.id.slice(0, 8)}</p>
                <p className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={o.status} />
                <span className="text-sm font-semibold">${Number(o.total).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-card rounded-2xl border p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4 text-card-foreground">Products</h2>
          {loading ? <EmptyState message="Loading..." /> : products.length === 0 ? <EmptyState message="Add products in Manage Data." /> : products.map((p) => (
            <div key={p.id} className="flex items-center justify-between py-2 border-b last:border-0">
              <span className="text-sm text-foreground">{p.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${p.stock > 0 ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── Rider ─── */
const RiderDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [available, setAvailable] = useState<any[]>([]);
  const [mine, setMine] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [avail, assigned] = await Promise.all([
        getAll("orders", { filters: [{ column: "status", op: "eq", value: "ready" }], orderBy: { column: "created_at", ascending: false }, limit: 10 }),
        getAll("orders", { filters: [{ column: "rider_id", op: "eq", value: user.id }], orderBy: { column: "created_at", ascending: false } }),
      ]);
      setAvailable(avail.filter((o: any) => !o.rider_id));
      setMine(assigned);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [user]);

  const accept = async (orderId: string) => {
    if (!user) return;
    try {
      await updateRecord("orders", orderId, { rider_id: user.id, status: "in_transit" });
      toast({ title: "Delivery accepted!" });
      load();
    } catch (e: any) {
      toast({ title: "Could not accept", description: e?.message, variant: "destructive" });
    }
  };

  const earnings = mine.filter((o: any) => o.status === "delivered").reduce((s, o: any) => s + Number(o.total ?? 0) * 0.2, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Rider Dashboard</h1>
        <p className="text-muted-foreground">Welcome back!</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard label="My Deliveries" value={loading ? "…" : String(mine.length)} icon={Bike} />
        <StatCard label="Estimated Earnings" value={loading ? "…" : `$${earnings.toFixed(2)}`} icon={DollarSign} />
        <StatCard label="Available Now" value={loading ? "…" : String(available.length)} icon={TrendingUp} />
      </div>
      <div className="bg-card rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">Available Deliveries</h2>
        {loading ? <EmptyState message="Loading..." /> : available.length === 0 ? <EmptyState message="No deliveries available right now." /> : available.map((o: any) => (
          <div key={o.id} className="flex items-center justify-between py-3 border-b last:border-0">
            <div>
              <p className="text-sm font-medium text-foreground">Order #{o.id.slice(0, 8)}</p>
              <p className="text-xs text-muted-foreground">{o.delivery_address ?? "—"}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">${(Number(o.total) * 0.2).toFixed(2)}</span>
              <Button size="sm" onClick={() => accept(o.id)} className="gradient-primary text-primary-foreground rounded-full text-xs">Accept</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── Customer ─── */
const CustomerDashboard = () => {
  const { user } = useAuth();
  const [shops, setShops] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [s, o] = await Promise.all([
          getAll("shops", { filters: [{ column: "active", op: "eq", value: true }], orderBy: { column: "created_at", ascending: false } }),
          user ? getAll("orders", { filters: [{ column: "customer_id", op: "eq", value: user.id }], orderBy: { column: "created_at", ascending: false }, limit: 5 }) : Promise.resolve([]),
        ]);
        setShops(s);
        setOrders(o);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const filtered = shops.filter((s: any) =>
    !search.trim() || s.name?.toLowerCase().includes(search.toLowerCase()) || s.type?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Browse Shops</h1>
        <p className="text-muted-foreground">Discover local stores in your neighborhood</p>
      </div>
      <input
        type="search"
        placeholder="Search shops..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md px-4 py-2 rounded-full border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {loading ? <EmptyState message="Loading shops..." /> : filtered.length === 0 ? (
        <EmptyState message={shops.length === 0 ? "No shops are open yet. Be the first!" : "No shops match your search."} />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((shop: any) => (
            <div key={shop.id} className="bg-card rounded-2xl border p-6 shadow-sm hover:shadow-md transition cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition">{shop.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{shop.type ?? "Local shop"}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                <span>⭐ {shop.rating ?? "—"}</span>
                {shop.delivery_time && <span>🕐 {shop.delivery_time}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="bg-card rounded-2xl border p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4 text-card-foreground">My Orders</h2>
        {orders.length === 0 ? <EmptyState message="You haven't placed any orders yet." /> : orders.map((o: any) => (
          <div key={o.id} className="flex items-center justify-between py-3 border-b last:border-0">
            <div>
              <p className="text-sm font-medium text-foreground">Order #{o.id.slice(0, 8)}</p>
              <p className="text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={o.status} />
              <span className="text-sm font-semibold">${Number(o.total).toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const roleConfig: Record<string, { label: string; nav: { label: string; icon: any }[] }> = {
  admin: { label: "Admin", nav: [{ label: "Overview", icon: Home }, { label: "Shops", icon: Store }, { label: "Riders", icon: Bike }, { label: "Orders", icon: Package }, { label: "Analytics", icon: BarChart3 }] },
  shop: { label: "Shop", nav: [{ label: "Overview", icon: Home }, { label: "Products", icon: Package }, { label: "Orders", icon: ShoppingCart }] },
  rider: { label: "Rider", nav: [{ label: "Overview", icon: Home }, { label: "Deliveries", icon: Package }, { label: "Earnings", icon: DollarSign }] },
  customer: { label: "Customer", nav: [{ label: "Shops", icon: Store }, { label: "Orders", icon: ShoppingCart }] },
};

const Dashboard = () => {
  const { role } = useParams<{ role: string }>();
  const navigate = useNavigate();
  const { roles, signOut } = useAuth();
  const config = roleConfig[role || "customer"];

  if (!config) return <div>Invalid role</div>;
  // Redirect to a role the user actually has if mismatched
  if (roles.length > 0 && !roles.includes(role as AppRole)) {
    return <Navigate to={`/dashboard/${roles.includes("admin") ? "admin" : roles[0]}`} replace />;
  }

  const dashboards: Record<string, JSX.Element> = {
    admin: <AdminDashboard />, shop: <ShopDashboard />, rider: <RiderDashboard />, customer: <CustomerDashboard />,
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-muted/30 flex">
      <aside className="hidden md:flex w-64 flex-col bg-card border-r p-6">
        <Link to="/" className="text-xl font-bold text-primary mb-8">🏘️ NeighborDrop</Link>
        <nav className="flex-1 space-y-1">
          {config.nav.map((item) => (
            <button key={item.label} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition">
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
          {role === "admin" && (
            <Link to="/admin/data" className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition">
              <Database className="h-4 w-4" /> Manage Data
            </Link>
          )}
        </nav>
        <button onClick={handleSignOut} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent transition">
          <LogOut className="h-4 w-4" /> Log Out
        </button>
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="md:hidden flex items-center justify-between mb-6">
          <Link to="/" className="text-lg font-bold text-primary">🏘️ NeighborDrop</Link>
          <span className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full font-medium">{config.label}</span>
        </div>
        {dashboards[role || "customer"]}
      </main>
    </div>
  );
};

export default Dashboard;
