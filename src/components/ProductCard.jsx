import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { dispatch, state } = useCart();
  const item = state.cartItems.find((item) => item.id === product.id);
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "1rem",
        margin: "1rem",
        width: "200px",
      }}
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{ width: "100%", height: "auto" }}
      />
      <h3>{product.title}</h3>
      <p>${product.price}</p>

      {item ? (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button
            onClick={() =>
              dispatch({ type: "DECREMENT_QUANTITY", payload: product })
            }
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button
            onClick={() =>
              dispatch({ type: "INCREMENT_QUANTITY", payload: product })
            }
          >
            +
          </button>
        </div>
      ) : (
        <button
          onClick={() => dispatch({ type: "ADD_TO_CART", payload: product })}
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;
