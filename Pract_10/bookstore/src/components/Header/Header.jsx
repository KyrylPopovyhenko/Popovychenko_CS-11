import "./Header.css";
import logo from '../../assets/logo.png';

export default function Header() {
  return (
    <header className="site-header">
      <a href="#home">
        <img className="header-logo" src={logo} alt="Book Store" />
        </a>

      <nav className="header-nav" aria-label="Main navigation">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#contact">CONTACT</a>
        <a href="#page1">PAGE 1</a>
        <a href="#page2">PAGE 2</a>
        <a href="#store">STORE</a>
      </nav>

      <button type="button">Cart (0)</button>
    </header>
  );
}