import "./Header.css";
import logo from "../../assets/logo.png";
import cart from "../../assets/cart_optimized.svg";
import { NavLink, Link } from "react-router";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/">
        <img className="header-logo" src={logo} alt="Book Store" />
      </Link>

      <nav className="header-nav" aria-label="Main navigation">
        <NavLink to="/" end>HOME</NavLink>
        <NavLink to="/about">ABOUT</NavLink>
        <NavLink to="/contact">CONTACT</NavLink>
        <NavLink to="/page1">PAGE 1</NavLink>
        <NavLink to="/page2">PAGE 2</NavLink>
        <NavLink to="/store">STORE</NavLink>
      </nav>

      <button className="cart-b" type="button">
        <img className="cart" src={cart} alt="Cart" />
      </button>
    </header>
  );
}
