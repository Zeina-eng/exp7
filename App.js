import React from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  return (
    <div className="container">
      <Header />
      <div className="main">
        <ProductList />
        <Cart />
      </div>
    </div>
  );
};

export default App;
