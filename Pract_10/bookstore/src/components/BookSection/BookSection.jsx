import "./BookSection.css"

export default function BookSection({ image, reverse, children }) {
    return (
        <section className={`book-section ${reverse ? "reverse" : ""}`}>
            <div className="book-info">
                {children}
            </div>

            <img src={image} alt="" />
        </section>
    )
}