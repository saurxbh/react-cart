import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { state, dispatch } = useCart();

  const totalPrice = state.cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  return (
    <div>
      <h1>Your Cart</h1>
      {/* Items in your cart will be displayed here */}
      <ul>
        {state.cartItems.map((item) => (
          <li key={item.id}>
            {item.title} - ${item.price}
            <button
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: item })
              }
              style={{ marginLeft: "1rem" }}
            >
              Remove
            </button>
            <div
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <button
                onClick={() =>
                  dispatch({ type: "DECREMENT_QUANTITY", payload: item })
                }
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() =>
                  dispatch({ type: "INCREMENT_QUANTITY", payload: item })
                }
              >
                +
              </button>
              <div>{`Total: $${(item.quantity * item.price).toFixed(2)}`}</div>
            </div>
          </li>
        ))}
      </ul>
      {state.cartItems.length > 0 && (
        <>
          <h2>{`Total Cart Value: $${totalPrice.toFixed(2)}`}</h2>
          <button onClick={() => dispatch({ type: "RESET_CART" })}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
