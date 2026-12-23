import BookSection from "../BookSection/BookSection"
import book7 from "../../assets/book-7.png"
import book8 from "../../assets/book-8.png"

export default function FeaturedBooks() {
    return (
        <> 
            <div className="container">
                <BookSection image={book7}>
                    <h1>Featured Books for Thoughtful Living</h1>
                    <p>Discover a carefully selected collection of inspiring books about personal growth, creativity, nature, and the quiet moments that shape everyday life. Each title combines thoughtful writing with elegant botanical design, making these books meaningful reads and beautiful additions to any home library.</p>
                    <span>The Quiet Season</span>
                    <h3>By Maya Ellison</h3>
                </BookSection>
            </div>
            <div className="container">
                <BookSection image={book8} reverse>
                    {/* Второй текстовый блок */}
                </BookSection>
            </div>
        </>
    )
}