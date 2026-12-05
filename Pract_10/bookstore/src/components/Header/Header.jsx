import "./Header.css";
import logo from '../../assets/logo.png';

export default function Header() {
  return (
    <header className="site-header">
      <a href="#home">
        <img className="header-logo" src={logo} alt="Book Store" />
        </a>

      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#store">Store</a>
      </nav>

      <button type="button">Cart (0)</button>
    </header>
  );
}