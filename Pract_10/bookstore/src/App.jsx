import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx"
import BookCollection from "./components/BookCollection/BookCollection.jsx";
import FeaturedBooks from "./components/FeaturedBooks/FeaturedBooks.jsx";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <BookCollection />
      <FeaturedBooks />
    </>
  );
}