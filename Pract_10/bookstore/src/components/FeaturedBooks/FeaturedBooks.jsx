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
                    <h1>Hold Still</h1>
                    <h3>By Jonah Reeves</h3>
                    <p>Through short essays and personal observations, Hold Still invites readers to pause, breathe, and become more present. This thoughtful collection is ideal for anyone looking for calm, clarity, and a more intentional approach to daily life.</p>
                    <h2><strong>Genre:</strong> Essays & Reflections</h2>
                    <h2><strong>Price:</strong> $26.00</h2>
                </BookSection>
            </div>
        </>
    )
}