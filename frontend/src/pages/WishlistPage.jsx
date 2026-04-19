import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingCart, Trash2, ShoppingBag } from "lucide-react";

const WishlistPage = () => {
  const { wishlist, toggleWishlist, addToCart, isInCart } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (!isLoggedIn) navigate("/login"); }, [isLoggedIn]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container py-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
            <Heart style={{ height: "2rem", width: "2rem", color: "#e11d48", fill: "#e11d48" }} />
            <h1 className="dashboard-title" style={{ margin: 0 }}>My Wishlist</h1>
            {wishlist.length > 0 && (
              <span style={{ background: "#e11d48", color: "white", borderRadius: "999px", padding: "0.15rem 0.65rem", fontSize: "0.85rem", fontWeight: 700 }}>
                {wishlist.length}
              </span>
            )}
          </div>
          <p className="dashboard-subtitle">Products you love — saved for later</p>
        </motion.div>

        {wishlist.length === 0 ? (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: "center", padding: "5rem 2rem", background: "hsl(var(--card))", borderRadius: "1.25rem", marginTop: "2rem", border: "2px dashed hsl(var(--border))" }}>
            <Heart style={{ height: "4rem", width: "4rem", margin: "0 auto 1rem", color: "#e11d48", opacity: 0.4 }} />
            <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.5rem", color: "hsl(var(--foreground))" }}>Your wishlist is empty</h2>
            <p style={{ color: "hsl(var(--muted-foreground))", marginBottom: "1.5rem" }}>Save products you love and come back to them anytime</p>
            <Link to="/products" className="btn btn-primary">Discover Products</Link>
          </motion.div>
        ) : (
          <div style={{ marginTop: "2rem" }}>
            <p style={{ color: "hsl(var(--muted-foreground))", marginBottom: "1.25rem", fontSize: "0.95rem" }}>{wishlist.length} saved item{wishlist.length > 1 ? "s" : ""}</p>
            <div className="products-grid">
              <AnimatePresence>
                {wishlist.map((product) => {
                  const imageUrl = product.photos?.[0]?.dataUri || product.image || null;
                  const inCart = isInCart(product._id);
                  return (
                    <motion.div key={product._id}
                      initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                      style={{ background: "hsl(var(--card))", borderRadius: "1rem", overflow: "hidden", border: "1px solid hsl(var(--border))", position: "relative" }}>
                      {/* Wishlist remove button */}
                      <button onClick={() => toggleWishlist(product)}
                        style={{ position: "absolute", top: "0.75rem", right: "0.75rem", background: "white", border: "none", cursor: "pointer", borderRadius: "999px", width: "2rem", height: "2rem", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", zIndex: 2 }}>
                        <Heart style={{ height: "1rem", width: "1rem", color: "#e11d48", fill: "#e11d48" }} />
                      </button>

                      <Link to={"/product/" + product._id} style={{ textDecoration: "none" }}>
                        <div style={{ aspectRatio: "1/1", overflow: "hidden", background: "hsl(var(--muted))" }}>
                          {imageUrl
                            ? <img src={imageUrl} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s" }} />
                            : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem" }}>🎨</div>
                          }
                        </div>
                      </Link>

                      <div style={{ padding: "1rem" }}>
                        <p style={{ fontSize: "0.75rem", color: "hsl(var(--muted-foreground))", textTransform: "capitalize", marginBottom: "0.2rem" }}>{product.category}</p>
                        <h3 style={{ fontWeight: 600, fontSize: "0.95rem", marginBottom: "0.3rem", color: "hsl(var(--foreground))", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{product.name}</h3>
                        <p style={{ fontWeight: 700, color: "hsl(var(--primary))", fontSize: "1.05rem", marginBottom: "0.75rem" }}>₹{Number(product.price).toLocaleString("en-IN")}</p>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <button onClick={() => { addToCart(product); }}
                            className={inCart ? "btn btn-outline btn-sm" : "btn btn-primary btn-sm"}
                            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.35rem" }}>
                            <ShoppingCart style={{ height: "0.85rem", width: "0.85rem" }} />
                            {inCart ? "In Cart" : "Add to Cart"}
                          </button>
                          <button onClick={() => toggleWishlist(product)}
                            className="btn btn-ghost btn-sm"
                            style={{ color: "hsl(var(--destructive))", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                            <Trash2 style={{ height: "0.85rem", width: "0.85rem" }} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};
export default WishlistPage;
