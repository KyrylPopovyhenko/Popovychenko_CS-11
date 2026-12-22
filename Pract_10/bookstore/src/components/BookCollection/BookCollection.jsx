import "./BookCollection.css"
import BookCard from "../BookCard/BookCard"
import books from "../../data/books.json"

function BookCollection() {
  return (
    <div className="book-grid">
        <div className="container">
            {books.map(book => (
                <BookCard key={book.id} book={book} />
            ))}
        </div>
    </div>
  )
}

export default BookCollection