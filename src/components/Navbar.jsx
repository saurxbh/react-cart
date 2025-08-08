import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { state } = useCart();
  const itemCount = state.cartItems.length;
  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ marginRight: "1rem" }}>
        Home
      </Link>
      <Link to="/cart">Cart</Link>
      {itemCount > 0 ? ` (${itemCount})` : ""}
    </nav>
  );
};

export default Navbar;
