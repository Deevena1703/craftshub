import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, ShoppingBag, DollarSign, Package, Star, ArrowUp, ArrowDown, Eye, CheckCircle, Clock, XCircle } from "lucide-react";

const DEMO_ORDERS = [
  { id: "ORD-2024-001", product: "Hand-woven Silk Scarf", buyer: "Priya Sharma", amount: 1200, status: "delivered", date: "2024-04-15", category: "textiles" },
  { id: "ORD-2024-002", product: "Blue Pottery Vase", buyer: "Rahul Mehta", amount: 850, status: "delivered", date: "2024-04-12", category: "pottery" },
  { id: "ORD-2024-003", product: "Silver Tribal Necklace", buyer: "Ananya Patel", amount: 2200, status: "processing", date: "2024-04-18", category: "jewelry" },
  { id: "ORD-2024-004", product: "Embroidered Cushion Cover", buyer: "Deepak Nair", amount: 650, status: "delivered", date: "2024-04-10", category: "textiles" },
  { id: "ORD-2024-005", product: "Madhubani Painting", buyer: "Sunita Rao", amount: 3500, status: "shipped", date: "2024-04-17", category: "paintings" },
  { id: "ORD-2024-006", product: "Bamboo Basket Set", buyer: "Vikram Singh", amount: 480, status: "delivered", date: "2024-04-08", category: "baskets" },
  { id: "ORD-2024-007", product: "Terracotta Wind Chime", buyer: "Meera Joshi", amount: 320, status: "cancelled", date: "2024-04-05", category: "pottery" },
  { id: "ORD-2024-008", product: "Pashmina Shawl", buyer: "Arjun Khanna", amount: 4200, status: "delivered", date: "2024-04-03", category: "textiles" },
  { id: "ORD-2024-009", product: "Brass Ganesha Idol", buyer: "Kavita Reddy", amount: 1800, status: "shipped", date: "2024-04-19", category: "other" },
  { id: "ORD-2024-010", product: "Jute Wall Hanging", buyer: "Sanjay Iyer", amount: 750, status: "processing", date: "2024-04-19", category: "baskets" },
];

const STATUS_CONFIG = {
  delivered: { label: "Delivered", color: "#16a34a", bg: "#dcfce7", icon: CheckCircle },
  shipped: { label: "Shipped", color: "#2563eb", bg: "#dbeafe", icon: Eye },
  processing: { label: "Processing", color: "#d97706", bg: "#fef3c7", icon: Clock },
  cancelled: { label: "Cancelled", color: "#dc2626", bg: "#fee2e2", icon: XCircle },
};

const TransactionsPage = () => {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const totalRevenue = DEMO_ORDERS.filter(o => o.status !== "cancelled").reduce((s, o) => s + o.amount, 0);
  const deliveredOrders = DEMO_ORDERS.filter(o => o.status === "delivered");
  const pendingOrders = DEMO_ORDERS.filter(o => o.status === "processing" || o.status === "shipped");

  const filtered = DEMO_ORDERS
    .filter(o => filter === "all" || o.status === filter)
    .sort((a, b) => sortBy === "date" ? new Date(b.date) - new Date(a.date) : b.amount - a.amount);

  const StatCard = ({ icon: Icon, label, value, sub, color, trend }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{ background: "hsl(var(--card))", borderRadius: "1rem", padding: "1.25rem 1.5rem", border: "1px solid hsl(var(--border))", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
      <div style={{ width: "2.75rem", height: "2.75rem", borderRadius: "0.75rem", background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon style={{ height: "1.35rem", width: "1.35rem", color }} />
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: "0.8rem", color: "hsl(var(--muted-foreground))", marginBottom: "0.2rem" }}>{label}</p>
        <p style={{ fontSize: "1.4rem", fontWeight: 800, color: "hsl(var(--foreground))", lineHeight: 1.2 }}>{value}</p>
        {sub && <p style={{ fontSize: "0.75rem", color: trend === "up" ? "#16a34a" : trend === "down" ? "#dc2626" : "hsl(var(--muted-foreground))", marginTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.2rem" }}>
          {trend === "up" && <ArrowUp style={{ height: "0.7rem", width: "0.7rem" }} />}
          {trend === "down" && <ArrowDown style={{ height: "0.7rem", width: "0.7rem" }} />}
          {sub}
        </p>}
      </div>
    </motion.div>
  );

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 700, color: "hsl(var(--foreground))", marginBottom: "0.25rem" }}>Sales & Transactions 📊</h2>
        <p style={{ color: "hsl(var(--muted-foreground))", fontSize: "0.9rem" }}>Track your orders, revenue, and performance</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <StatCard icon={DollarSign} label="Total Revenue" value={`₹${Number(totalRevenue).toLocaleString("en-IN")}`} sub="+12% this month" trend="up" color="#16a34a" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={DEMO_ORDERS.length} sub={`${deliveredOrders.length} delivered`} color="#2563eb" />
        <StatCard icon={Clock} label="Pending Orders" value={pendingOrders.length} sub="Needs attention" trend="down" color="#d97706" />
        <StatCard icon={TrendingUp} label="Avg. Order Value" value={`₹${Math.round(totalRevenue / DEMO_ORDERS.filter(o => o.status !== "cancelled").length).toLocaleString("en-IN")}`} sub="Per order" color="#7c3aed" />
      </div>

      {/* Revenue by Category */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        style={{ background: "hsl(var(--card))", borderRadius: "1rem", padding: "1.5rem", border: "1px solid hsl(var(--border))", marginBottom: "1.5rem" }}>
        <h3 style={{ fontWeight: 700, marginBottom: "1rem", color: "hsl(var(--foreground))", fontSize: "1rem" }}>Revenue by Category</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {[
            { cat: "Textiles & Embroidery", amount: 6050, pct: 48, color: "#8b5cf6" },
            { cat: "Jewelry", amount: 2200, pct: 17, color: "#f59e0b" },
            { cat: "Paintings & Art", amount: 3500, pct: 28, color: "#ec4899" },
            { cat: "Pottery", amount: 850, pct: 7, color: "#14b8a6" },
          ].map(({ cat, amount, pct, color }) => (
            <div key={cat}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                <span style={{ fontSize: "0.85rem", color: "hsl(var(--foreground))" }}>{cat}</span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "hsl(var(--foreground))" }}>₹{Number(amount).toLocaleString("en-IN")}</span>
              </div>
              <div style={{ height: "8px", background: "hsl(var(--muted))", borderRadius: "999px", overflow: "hidden" }}>
                <motion.div initial={{ width: 0 }} animate={{ width: pct + "%" }} transition={{ duration: 0.8, ease: "easeOut" }}
                  style={{ height: "100%", background: color, borderRadius: "999px" }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Order Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        style={{ background: "hsl(var(--card))", borderRadius: "1rem", border: "1px solid hsl(var(--border))", overflow: "hidden" }}>
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid hsl(var(--border))", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <h3 style={{ fontWeight: 700, color: "hsl(var(--foreground))", fontSize: "1rem" }}>Order History</h3>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {/* Filter */}
            <div style={{ display: "flex", gap: "0.3rem" }}>
              {["all", "processing", "shipped", "delivered", "cancelled"].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  style={{ padding: "0.3rem 0.75rem", borderRadius: "999px", border: "1px solid", fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                    background: filter === f ? "hsl(var(--primary))" : "transparent",
                    color: filter === f ? "white" : "hsl(var(--muted-foreground))",
                    borderColor: filter === f ? "hsl(var(--primary))" : "hsl(var(--border))" }}>
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
            {/* Sort */}
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ padding: "0.3rem 0.75rem", borderRadius: "0.5rem", border: "1px solid hsl(var(--border))", fontSize: "0.8rem", background: "hsl(var(--background))", color: "hsl(var(--foreground))", cursor: "pointer" }}>
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "hsl(var(--muted))" }}>
                {["Order ID", "Product", "Buyer", "Amount", "Status", "Date"].map(h => (
                  <th key={h} style={{ padding: "0.75rem 1rem", textAlign: "left", fontSize: "0.78rem", fontWeight: 700, color: "hsl(var(--muted-foreground))", textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => {
                const sc = STATUS_CONFIG[order.status];
                const StatusIcon = sc.icon;
                return (
                  <motion.tr key={order.id}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    style={{ borderBottom: "1px solid hsl(var(--border))", transition: "background 0.15s" }}
                    onMouseEnter={e => e.currentTarget.style.background = "hsl(var(--muted))"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <td style={{ padding: "0.85rem 1rem", fontSize: "0.82rem", fontFamily: "monospace", color: "hsl(var(--primary))", fontWeight: 600, whiteSpace: "nowrap" }}>{order.id}</td>
                    <td style={{ padding: "0.85rem 1rem", fontSize: "0.88rem", fontWeight: 500, color: "hsl(var(--foreground))", maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{order.product}</td>
                    <td style={{ padding: "0.85rem 1rem", fontSize: "0.88rem", color: "hsl(var(--muted-foreground))", whiteSpace: "nowrap" }}>{order.buyer}</td>
                    <td style={{ padding: "0.85rem 1rem", fontSize: "0.95rem", fontWeight: 700, color: "hsl(var(--foreground))", whiteSpace: "nowrap" }}>₹{Number(order.amount).toLocaleString("en-IN")}</td>
                    <td style={{ padding: "0.85rem 1rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.25rem 0.65rem", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 600, background: sc.bg, color: sc.color, whiteSpace: "nowrap" }}>
                        <StatusIcon style={{ height: "0.75rem", width: "0.75rem" }} />{sc.label}
                      </span>
                    </td>
                    <td style={{ padding: "0.85rem 1rem", fontSize: "0.82rem", color: "hsl(var(--muted-foreground))", whiteSpace: "nowrap" }}>{new Date(order.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem", color: "hsl(var(--muted-foreground))" }}>
              <Package style={{ height: "2.5rem", width: "2.5rem", margin: "0 auto 0.75rem", opacity: 0.4 }} />
              <p>No orders found for this filter.</p>
            </div>
          )}
        </div>
      </motion.div>

      {/* Demo note */}
      <p style={{ fontSize: "0.75rem", color: "hsl(var(--muted-foreground))", textAlign: "center", marginTop: "1rem", fontStyle: "italic" }}>
        * Demo data shown. Real orders will appear here once buyers place orders through the platform.
      </p>
    </div>
  );
};
export default TransactionsPage;
