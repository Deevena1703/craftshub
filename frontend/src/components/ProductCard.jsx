import { Link } from "react-router-dom";
import { ShoppingCart, Heart } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ProductCard = ({ product }) => {
  const imageUrl = product.photos?.[0]?.dataUri || product.image || null;
  const { addToCart, toggleWishlist, isInWishlist, isInCart } = useCart();
  const { isLoggedIn, user } = useAuth();
  const isBuyer = isLoggedIn && user?.role === "buyer";
  const inWishlist = isInWishlist(product._id);
  const inCart = isInCart(product._id);

  return (
    <div className="product-card" style={{ position: "relative", display: "flex", flexDirection: "column" }}>
      {/* Wishlist button */}
      {isBuyer && (
        <button onClick={e => { e.preventDefault(); toggleWishlist(product); }}
          style={{ position: "absolute", top: "0.6rem", right: "0.6rem", zIndex: 2, background: "white", border: "none", cursor: "pointer", borderRadius: "50%", width: "2rem", height: "2rem", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", transition: "transform 0.2s" }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.15)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
          <Heart style={{ height: "0.9rem", width: "0.9rem", color: "#e11d48", fill: inWishlist ? "#e11d48" : "none", transition: "fill 0.2s" }} />
        </button>
      )}

      <Link to={"/product/" + product._id} style={{ textDecoration: "none", flex: 1 }}>
        <div style={{ aspectRatio: "1/1", overflow: "hidden", background: "hsl(var(--muted))" }}>
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} className="product-card-img" />
          ) : (
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem" }}>🎨</div>
          )}
        </div>
        <div className="product-card-body">
          <p className="product-card-manufacturer">{product.manufacturerName}</p>
          <h3 className="product-card-name">{product.name}</h3>
          <p className="product-card-desc">{product.description}</p>
          <p className="product-card-price">₹{Number(product.price).toLocaleString("en-IN")}</p>
        </div>
      </Link>

      {/* Add to Cart button */}
      {isBuyer && (
        <div style={{ padding: "0 0.75rem 0.75rem" }}>
          <button onClick={() => addToCart(product)}
            className={inCart ? "btn btn-outline btn-sm" : "btn btn-primary btn-sm"}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.35rem" }}>
            <ShoppingCart style={{ height: "0.85rem", width: "0.85rem" }} />
            {inCart ? "Added to Cart" : "Add to Cart"}
          </button>
        </div>
      )}
    </div>
  );
};
export default ProductCard;
