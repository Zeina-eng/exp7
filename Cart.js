import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQty, clearCart } from "../features/cartSlice";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>Shopping Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        items.map((item) => (
          <div key={item.id} className="cart-item">
            <span>{item.title}</span>
            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) =>
                dispatch(updateQty({ id: item.id, qty: e.target.value }))
              }
            />
            <span>₹{item.price * item.qty}</span>
            <button onClick={() => dispatch(removeItem(item.id))}>X</button>
          </div>
        ))
      )}

      {items.length > 0 && (
        <>
          <hr />
          <h3>Total: ₹{total}</h3>
          <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;
