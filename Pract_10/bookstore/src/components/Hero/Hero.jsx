import "./Hero.css";
import books from "../../assets/two-new-books-wrappers-4.jpg"

export default function Hero() {
  return (
    <div className="hero">
      <div className="container">
          <div className="hero-text">
              <h2>Over 4000 Amazon Reviews</h2>
              <h1>Best selling book</h1>
              <p>Our bookstore is a welcoming place for readers, writers, and curious minds</p>
              <button>VIEW MORE</button>
          </div>
          <img className="two-books" src={books} alt="Books-wrappers" />
        </div>
    </div>
  );
}
