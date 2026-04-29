import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = ({ searchTerm, setSearchTerm, orderCount }) => {

  return (
    <div className="navbar">

      {/* LOGO */}
      <h1 className="logo">Zomato</h1>

      {/* SEARCH BAR */}
      <div className="search-container">
        <input
          type="text"
          placeholder='Search'
          className="search-bar"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* NAV BUTTONS */}
      <div className="nav-buttons">

        <Link to="/">
          <button className="nav-btn">Home</button>
        </Link>

        <Link to="/about">
          <button className="nav-btn">About</button>
        </Link>

        <Link to="/login">
          <button className="nav-btn">Login</button>
        </Link>

        <Link to="/cart">
          <button className="cart-btn">
            View Cart
          </button>
        </Link>

        <Link to="/myorders">
          <button className="myorders-btn">
            My Orders
            {orderCount > 0 && (
              <span className="order-badge">{orderCount}</span>
            )}
          </button>
        </Link>

      </div>

    </div>
  );
};

export default Header;