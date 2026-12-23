import "./Footer.css"
import logo from "../../assets/logo.png"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <img src={logo} alt="Book Store" />

                <div className="footer-grid">
                    <div>
                        <h3>Address</h3>
                        <p>Leaf & Letter Books</p>
                        <p>148 Willow Street</p>
                        <p>Portland, OR 97205</p>
                    </div>

                    <div>
                        <h3>Opening Hours</h3>
                        <p>Monday–Friday: 9:00 AM–7:00 PM</p>
                        <p>Saturday: 10:00 AM–6:00 PM</p>
                        <p>Sunday: 11:00 AM–5:00 PM</p>
                    </div>

                    <div>
                        <h3>Contact</h3>
                        <p>Phone: +1 503 555 0148</p>
                        <p>Email: hello@leafandletterbooks.com</p>
                    </div>

                    <div>
                        <h3>Send Us a Message</h3>
                        <p>Looking for a particular title, planning a book-club order, or interested in an upcoming event?</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}