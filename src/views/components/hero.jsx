import '../../css/hero.css'
import heroImage from '../../assets/hero.jpeg'

export default function Hero() {
    return (
        <section className="hotel-hero">
            <div className="hotel-hero-background">
                <img
                    src={heroImage}
                    alt="Aurelia Hotel & Resort"
                />

                <div className="hotel-hero-overlay"></div>
            </div>

            <div className="hotel-hero-container">
                <div className="hotel-hero-content">
                    <span className="hotel-hero-eyebrow">
                        A QUIET PLACE TO ARRIVE
                    </span>

                    <h1 className="hotel-hero-title">
                        Stay somewhere
                        <br />
                        <em>beautiful.</em>
                    </h1>

                    <p className="hotel-hero-description">
                        Thoughtfully designed spaces, warm hospitality, and
                        memorable experiences in the heart of the city.
                    </p>

                    <div className="hotel-hero-actions">
                        <a href="#booking" className="hotel-hero-primary">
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

                        <a href="#rooms" className="hotel-hero-secondary">
                            Explore Rooms
                        </a>
                    </div>

                    <div className="hotel-hero-location">
                        <span className="hotel-hero-location-icon">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M20 10.5C20 15.5 12 21 12 21C12 21 4 15.5 4 10.5C4 6.35786 7.58172 3 12 3C16.4183 3 20 6.35786 20 10.5Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <circle
                                    cx="12"
                                    cy="10"
                                    r="2.5"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                            </svg>
                        </span>

                        <div className="hotel-hero-location-content">
                            <span>LOCATION</span>
                            <strong>Jakarta, Indonesia</strong>
                        </div>
                    </div>
                </div>

                <div className="hotel-hero-scroll">
                    <span>SCROLL TO EXPLORE</span>

                    <div className="hotel-hero-scroll-line"></div>
                </div>
            </div>

            <div className="hotel-hero-booking">
                <div className="hotel-hero-booking-field">
                    <span>CHECK IN</span>

                    <div>
                        <strong>18</strong>
                        <small>SEP 2026</small>
                    </div>
                </div>

                <div className="hotel-hero-booking-divider"></div>

                <div className="hotel-hero-booking-field">
                    <span>CHECK OUT</span>

                    <div>
                        <strong>21</strong>
                        <small>SEP 2026</small>
                    </div>
                </div>

                <div className="hotel-hero-booking-divider"></div>

                <div className="hotel-hero-booking-field">
                    <span>GUESTS</span>

                    <div>
                        <strong>02</strong>
                        <small>GUESTS</small>
                    </div>
                </div>

                <button
                    type="button"
                    className="hotel-hero-booking-button"
                >
                    <span>Check Availability</span>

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
            </div>
        </section>
    )
}