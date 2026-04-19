import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, User, Menu, X, ShoppingCart, Heart, UserCircle } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();
  const { cartCount, wishlist } = useCart();
  const isBuyer = isLoggedIn && user?.role === "buyer";

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo">
          <ShoppingBag className="navbar-logo-icon" />
          <span className="navbar-logo-text">Crafts Hub</span>
        </Link>

        <div className="navbar-links">
          <Link to="/products" className="navbar-link">Browse Products</Link>
          <Link to="/categories" className="navbar-link">Categories</Link>
          {isLoggedIn ? (
            <>
              {isBuyer && (
                <>
                  <button className="btn btn-outline btn-sm" aria-label="Wishlist" onClick={() => navigate("/wishlist")}
                    style={{ position: "relative" }}>
                    <Heart style={{ height: "1rem", width: "1rem", color: wishlist.length > 0 ? "#e11d48" : undefined, fill: wishlist.length > 0 ? "#e11d48" : "none" }} />
                    {wishlist.length > 0 && (
                      <span style={{ position: "absolute", top: "-6px", right: "-6px", background: "#e11d48", color: "white", borderRadius: "50%", width: "16px", height: "16px", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                        {wishlist.length}
                      </span>
                    )}
                  </button>
                  <button className="btn btn-outline btn-sm" aria-label="Cart" onClick={() => navigate("/cart")}
                    style={{ position: "relative" }}>
                    <ShoppingCart style={{ height: "1rem", width: "1rem" }} />
                    {cartCount > 0 && (
                      <span style={{ position: "absolute", top: "-6px", right: "-6px", background: "hsl(var(--primary))", color: "white", borderRadius: "50%", width: "16px", height: "16px", fontSize: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                        {cartCount > 9 ? "9+" : cartCount}
                      </span>
                    )}
                  </button>
                </>
              )}
              <button className="btn btn-outline btn-sm" onClick={() => navigate("/profile")}>
                <UserCircle style={{ height: "1rem", width: "1rem" }} /> Profile
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-outline btn-sm" onClick={() => navigate("/login")}>
                <User style={{ height: "1rem", width: "1rem" }} /> Login
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate("/register")}>
                Get Started
              </button>
            </>
          )}
        </div>

        <button className="navbar-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X style={{ height: "1.5rem", width: "1.5rem" }} /> : <Menu style={{ height: "1.5rem", width: "1.5rem" }} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar-mobile-menu">
          <Link to="/products" className="navbar-link" onClick={() => setMobileOpen(false)}>Browse Products</Link>
          <Link to="/categories" className="navbar-link" onClick={() => setMobileOpen(false)}>Categories</Link>
          {isLoggedIn ? (
            <>
              {isBuyer && (
                <>
                  <button className="btn btn-outline btn-sm" onClick={() => { navigate("/wishlist"); setMobileOpen(false); }}>
                    <Heart style={{ height: "1rem", width: "1rem" }} /> Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
                  </button>
                  <button className="btn btn-outline btn-sm" onClick={() => { navigate("/cart"); setMobileOpen(false); }}>
                    <ShoppingCart style={{ height: "1rem", width: "1rem" }} /> Cart {cartCount > 0 && `(${cartCount})`}
                  </button>
                </>
              )}
              <button className="btn btn-outline btn-sm" onClick={() => { navigate("/profile"); setMobileOpen(false); }}>
                <UserCircle style={{ height: "1rem", width: "1rem" }} /> Profile
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-outline btn-sm" onClick={() => { navigate("/login"); setMobileOpen(false); }}>Login</button>
              <button className="btn btn-primary btn-sm" onClick={() => { navigate("/register"); setMobileOpen(false); }}>Get Started</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
export default Navbar;
