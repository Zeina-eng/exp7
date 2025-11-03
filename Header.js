import React from "react";
import { useSelector } from "react-redux";

const Header = () => {
  const items = useSelector((state) => state.cart.items);
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="header">
      <h1>Redux Shopping Cart</h1>
      <p>🛍️ Items in Cart: <strong>{totalQty}</strong></p>
    </header>
  );
};

export default Header;
