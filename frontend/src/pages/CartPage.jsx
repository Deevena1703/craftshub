import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Heart } from "lucide-react";

const CartPage = () => {
  const { cart, removeFromCart, updateQty, clearCart, cartTotal, cartCount } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (!isLoggedIn) navigate("/login"); }, [isLoggedIn]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
            <ShoppingCart style={{ height: "2rem", width: "2rem", color: "hsl(var(--primary))" }} />
            <h1 className="dashboard-title" style={{ margin: 0 }}>My Cart</h1>
            {cartCount > 0 && (
              <span style={{ background: "hsl(var(--primary))", color: "white", borderRadius: "999px", padding: "0.15rem 0.65rem", fontSize: "0.85rem", fontWeight: 700 }}>
                {cartCount}
              </span>
            )}
          </div>
          <p className="dashboard-subtitle">Review your selected handmade products</p>
        </motion.div>

        {cart.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: "center", padding: "5rem 2rem", background: "hsl(var(--card))", borderRadius: "1.25rem", marginTop: "2rem", border: "2px dashed hsl(var(--border))" }}>
            <ShoppingBag style={{ height: "4rem", width: "4rem", margin: "0 auto 1rem", color: "hsl(var(--muted-foreground))", opacity: 0.5 }} />
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.5rem", color: "hsl(var(--foreground))" }}>Your cart is empty</h2>
            <p style={{ color: "hsl(var(--muted-foreground))", marginBottom: "1.5rem" }}>Explore handmade products from rural artisans</p>
            <Link to="/products" className="btn btn-primary">Browse Products</Link>
          </motion.div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" }}
            className="cart-layout">
            {/* Cart Items */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h2 style={{ fontSize: "1.1rem", fontWeight: 600, color: "hsl(var(--foreground))" }}>{cart.length} item{cart.length > 1 ? "s" : ""}</h2>
                <button onClick={clearCart} style={{ fontSize: "0.85rem", color: "hsl(var(--destructive))", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                  <Trash2 style={{ height: "0.9rem", width: "0.9rem" }} /> Clear All
                </button>
              </div>
              <AnimatePresence>
                {cart.map((item) => {
                  const imageUrl = item.photos?.[0]?.dataUri || item.image || null;
                  return (
                    <motion.div key={item._id}
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                      style={{ display: "flex", gap: "1rem", background: "hsl(var(--card))", borderRadius: "1rem", padding: "1rem", marginBottom: "1rem", border: "1px solid hsl(var(--border))", alignItems: "center" }}>
                      <div style={{ width: "90px", height: "90px", borderRadius: "0.75rem", overflow: "hidden", flexShrink: 0, background: "hsl(var(--muted))", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {imageUrl ? <img src={imageUrl} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: "2rem" }}>🎨</span>}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 style={{ fontWeight: 600, fontSize: "1rem", marginBottom: "0.2rem", color: "hsl(var(--foreground))", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</h3>
                        <p style={{ fontSize: "0.8rem", color: "hsl(var(--muted-foreground))", marginBottom: "0.5rem", textTransform: "capitalize" }}>{item.category}</p>
                        <p style={{ fontWeight: 700, color: "hsl(var(--primary))", fontSize: "1rem" }}>₹{Number(item.price).toLocaleString("en-IN")}</p>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", background: "hsl(var(--muted))", borderRadius: "999px", padding: "0.2rem 0.5rem" }}>
                          <button onClick={() => updateQty(item._id, item.qty - 1)}
                            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", padding: "0.2rem", color: "hsl(var(--foreground))" }}>
                            <Minus style={{ height: "0.85rem", width: "0.85rem" }} />
                          </button>
                          <span style={{ fontWeight: 700, minWidth: "1.5rem", textAlign: "center", fontSize: "0.95rem" }}>{item.qty}</span>
                          <button onClick={() => updateQty(item._id, item.qty + 1)}
                            style={{ background: "none", border: "none", cursor: "pointer", display: "flex", padding: "0.2rem", color: "hsl(var(--foreground))" }}>
                            <Plus style={{ height: "0.85rem", width: "0.85rem" }} />
                          </button>
                        </div>
                        <p style={{ fontSize: "0.8rem", color: "hsl(var(--muted-foreground))" }}>₹{Number(item.price * item.qty).toLocaleString("en-IN")}</p>
                        <button onClick={() => removeFromCart(item._id)}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(var(--destructive))", display: "flex", alignItems: "center" }}>
                          <Trash2 style={{ height: "0.9rem", width: "0.9rem" }} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div>
              <div style={{ background: "hsl(var(--card))", borderRadius: "1.25rem", padding: "1.5rem", border: "1px solid hsl(var(--border))", position: "sticky", top: "5rem" }}>
                <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "1.25rem", color: "hsl(var(--foreground))" }}>Order Summary</h2>
                <div style={{ borderBottom: "1px solid hsl(var(--border))", paddingBottom: "1rem", marginBottom: "1rem" }}>
                  {cart.map(item => (
                    <div key={item._id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: "0.5rem", color: "hsl(var(--muted-foreground))" }}>
                      <span style={{ maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.name} × {item.qty}</span>
                      <span>₹{Number(item.price * item.qty).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem", fontSize: "0.9rem", color: "hsl(var(--muted-foreground))" }}>
                  <span>Subtotal</span><span>₹{Number(cartTotal).toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem", fontSize: "0.9rem", color: "hsl(var(--muted-foreground))" }}>
                  <span>Delivery</span><span style={{ color: "hsl(120 50% 40%)" }}>FREE</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.15rem", marginTop: "0.75rem", paddingTop: "0.75rem", borderTop: "2px solid hsl(var(--border))", color: "hsl(var(--foreground))" }}>
                  <span>Total</span><span style={{ color: "hsl(var(--primary))" }}>₹{Number(cartTotal).toLocaleString("en-IN")}</span>
                </div>
                <button className="btn btn-primary" style={{ width: "100%", marginTop: "1.25rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontSize: "1rem", padding: "0.85rem" }}
                  onClick={() => alert("Payment gateway integration coming soon! 🚀")}>
                  Proceed to Checkout <ArrowRight style={{ height: "1rem", width: "1rem" }} />
                </button>
                <Link to="/products" style={{ display: "block", textAlign: "center", marginTop: "0.75rem", fontSize: "0.875rem", color: "hsl(var(--primary))", textDecoration: "none" }}>
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};
export default CartPage;
