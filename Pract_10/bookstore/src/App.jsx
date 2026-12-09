import "./App.css";
import Header from "./components/Header/Header.jsx";
import { Routes, Route } from "react-router";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<h1>Home</h1>} />
          <Route path="/about" element={<h1>About</h1>} />
          <Route path="/contact" element={<h1>Contact</h1>} />
          <Route path="/page1" element={<h1>Page 1</h1>} />
          <Route path="/page2" element={<h1>Page 2</h1>} />
          <Route path="/store" element={<h1>Store</h1>} />
        </Routes>
      </main>
    </>
  );
}
