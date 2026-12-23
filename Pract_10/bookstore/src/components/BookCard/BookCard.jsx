import "./BookCard.css";

function BookCard({ book }) {
  return (
    <article className="book-card">
        <img src={book.image} alt={book.name} />
        <h3>{book.name}</h3>
        <del>${book.oldPrice.toFixed(2)}</del>
        <span>${book.price.toFixed(2)}</span>
        <button>ADD TO CART</button>
    </article>
  )
}

export default BookCard