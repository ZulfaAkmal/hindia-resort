import { useState } from 'react'
import '../../css/navbar.css'
import hotelBrandMark from "../../assets/brand.png";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navLinks = [
        { label: 'Home', href: '#' },
        { label: 'Rooms', href: '#rooms' },
        { label: 'Facilities', href: '#facilities' },
        { label: 'Experience', href: '#experience' },
        { label: 'About Us', href: '#about' }
    ]

    return (
        <header className="hotel-navbar">
            <div className="hotel-navbar-container">
                <a href="#" className="hotel-brand">

                    <div className="hotel-brand-mark">
                        <img src={hotelBrandMark} alt="Hotel Brand" />
                    </div>

                    <div className="hotel-brand-content">
                        <span className="hotel-brand-name">HINDIA</span>
                        <span className="hotel-brand-subtitle">HOTEL & RESORT</span>
                    </div>
                </a>

                <nav className="hotel-nav-menu">
                    {navLinks.map((link, index) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className={`hotel-nav-link ${index === 0 ? 'active' : ''}`}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="hotel-navbar-actions">
                    <button className="hotel-language">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle
                                cx="12"
                                cy="12"
                                r="9"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M3 12H21"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M12 3C14.2 5.4 15.3 8.4 15.3 12C15.3 15.6 14.2 18.6 12 21"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                            <path
                                d="M12 3C9.8 5.4 8.7 8.4 8.7 12C8.7 15.6 9.8 18.6 12 21"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                        </svg>
                        <span>EN</span>
                        <svg
                            className="hotel-language-chevron"
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M7 10L12 15L17 10"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>

                    <a href="#produk" className="hotel-booking-button">
                        <span>Book Your Stay</span>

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

                    <button
                        className={`hotel-mobile-toggle ${isMenuOpen ? 'open' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>

            <div className={`hotel-mobile-menu ${isMenuOpen ? 'show' : ''}`}>
                <nav>
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <span>{link.label}</span>

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M5 12H19"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M13 6L19 12L13 18"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </a>
                    ))}
                </nav>

                <a href="#booking" className="hotel-mobile-booking">
                    Book Your Stay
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
        </header>
    )
}