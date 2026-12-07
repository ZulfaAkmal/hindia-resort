import '../../css/footer.css'
import hotelBrandMark from "../../assets/brand.png";

export default function Footer() {
    const footerLinks = {
        explore: [
            { label: 'Rooms & Suites', href: '#rooms' },
            { label: 'Dining', href: '#dining' },
            { label: 'Facilities', href: '#facilities' },
            { label: 'Experiences', href: '#experience' }
        ],
        hotel: [
            { label: 'About Us', href: '#about' },
            { label: 'Our Story', href: '#story' },
            { label: 'Gallery', href: '#gallery' },
            { label: 'Contact', href: '#contact' }
        ],
        support: [
            { label: 'FAQ', href: '#faq' },
            { label: 'Privacy Policy', href: '#privacy' },
            { label: 'Terms & Conditions', href: '#terms' },
            { label: 'Cancellation Policy', href: '#cancellation' }
        ]
    }

    return (
        <footer className="hotel-footer">
            <div className="hotel-footer-main">
                <div className="hotel-footer-container">
                    <div className="hotel-footer-brand-column">
                        <a href="#" className="hotel-footer-brand">
                            <span className="hotel-footer-brand-mark">
                                <img src={hotelBrandMark} alt="Hotel Brand" />
                            </span>

                            <span className="hotel-footer-brand-text">
                                <strong>HINDIA</strong>
                                <small>HOTEL & RESORT</small>
                            </span>
                        </a>

                        <p className="hotel-footer-location">
                            Jalan Senopati No. 88
                            <br />
                            Jakarta Selatan 12190
                            <br />
                            Indonesia
                        </p>

                        <div className="hotel-footer-contact">
                            <a href="tel:+622112345678">
                                +62 21 1234 5678
                            </a>

                            <a href="mailto:hello@aureliahotel.com">
                                hello@aureliahotel.com
                            </a>
                        </div>

                        <div className="hotel-footer-socials">
                            <a href="#" aria-label="Instagram">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect
                                        x="3"
                                        y="3"
                                        width="18"
                                        height="18"
                                        rx="5"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                    <circle
                                        cx="12"
                                        cy="12"
                                        r="4"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />
                                    <circle
                                        cx="17.3"
                                        cy="6.8"
                                        r="1"
                                        fill="currentColor"
                                    />
                                </svg>
                            </a>

                            <a href="#" aria-label="Facebook">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M14 8H16V4H14C10.686 4 9 5.686 9 9V11H6V15H9V21H13V15H16L17 11H13V9C13 8.448 13.448 8 14 8Z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </a>

                            <a href="#" aria-label="LinkedIn">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M6 9V18"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M6 6.2V6"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M10 18V9"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M10 13C10 10.8 11.2 9 13.2 9C15.2 9 17 10.4 17 13V18"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </a>

                            <a href="#" aria-label="X">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M5 4L19 20"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M19 4L5 20"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="hotel-footer-links">
                        <div className="hotel-footer-link-group">
                            <span>EXPLORE</span>

                            {footerLinks.explore.map((link) => (
                                <a key={link.label} href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        <div className="hotel-footer-link-group">
                            <span>THE HOTEL</span>

                            {footerLinks.hotel.map((link) => (
                                <a key={link.label} href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>

                        <div className="hotel-footer-link-group">
                            <span>SUPPORT</span>

                            {footerLinks.support.map((link) => (
                                <a key={link.label} href={link.href}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="hotel-footer-feature">
                        <div className="hotel-footer-feature-content">
                            <span className="hotel-footer-feature-eyebrow">
                                YOUR NEXT ESCAPE
                            </span>

                            <p>
                                Discover thoughtful stays, refined comfort,
                                and memorable experiences designed around the
                                way you love to travel.
                            </p>

                            <a
                                href="#booking"
                                className="hotel-footer-cta"
                            >
                                <span>Plan Your Stay</span>

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M5 12H19"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M13 6L19 12L13 18"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </a>
                        </div>

                        <div className="hotel-footer-newsletter">
                            <span className="hotel-footer-newsletter-label">
                                STAY IN THE KNOW
                            </span>

                            <strong>
                                Receive our latest stories & offers.
                            </strong>

                            <form className="hotel-footer-form">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    aria-label="Your email address"
                                />

                                <button
                                    type="submit"
                                    aria-label="Subscribe"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M5 12H19"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                        />
                                        <path
                                            d="M13 6L19 12L13 18"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>
                            </form>

                            <p className="hotel-footer-form-note">
                                By subscribing, you agree to receive
                                occasional updates from Aurelia Hotel &
                                Resort.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hotel-footer-bottom">
                <div className="hotel-footer-container">
                    <p>
                        © {new Date().getFullYear()} Aurelia Hotel & Resort.
                        All rights reserved.
                    </p>

                    <div className="hotel-footer-bottom-links">
                        <a href="#privacy">Privacy</a>
                        <span></span>
                        <a href="#terms">Terms</a>
                        <span></span>
                        <a href="#accessibility">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}