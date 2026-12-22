import "./BookCard.css";

function BookCard({ book }) {
  return (
    <article className="book-card">
        <img src={book.image} alt={book.name} />
        <h3>{book.name}</h3>
        <del>${book.oldPrice}</del>
        <span>${book.price}</span>
        <button>Add to cart</button>
    </article>
  )
}

export default BookCard