const stats = [
    {
        label: 'Total Revenue',
        value: '$128,420',
        change: '+12.8%',
        detail: 'vs. last month',
        icon: (
            <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 3V21" />
                <path d="M16 7.5C16 5.8 14.4 5 12 5C9.6 5 8 6.2 8 8C8 10 9.5 10.8 12 11.5C14.5 12.2 16 13 16 15C16 17 14.2 18.5 12 18.5C9.6 18.5 8 17.4 8 15.5" />
            </svg>
        ),
        tone: 'dark'
    },
    {
        label: 'Occupancy Rate',
        value: '86.4%',
        change: '+4.2%',
        detail: 'vs. last month',
        icon: (
            <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 20V10" />
                <path d="M10 20V6" />
                <path d="M16 20V12" />
                <path d="M22 20V4" />
            </svg>
        ),
        tone: 'light'
    },
    {
        label: 'Active Bookings',
        value: '184',
        change: '+18',
        detail: 'new this month',
        icon: (
            <svg viewBox="0 0 24 24" fill="none">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 3V7" />
                <path d="M16 3V7" />
                <path d="M4 10H20" />
            </svg>
        ),
        tone: 'light'
    },
    {
        label: 'Available Rooms',
        value: '28',
        change: '12%',
        detail: 'of total inventory',
        icon: (
            <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 19V9" />
                <path d="M20 19V9" />
                <path d="M4 12H20" />
                <path d="M7 12V8C7 6.3 8.3 5 10 5H14C15.7 5 17 6.3 17 8V12" />
                <path d="M2 19H22" />
            </svg>
        ),
        tone: 'light'
    }
]

const bookings = [
    {
        guest: 'Olivia Martin',
        room: 'Ocean Villa',
        dates: '18 Sep — 21 Sep',
        amount: '$1,240',
        status: 'Confirmed'
    },
    {
        guest: 'Daniel Carter',
        room: 'Garden Suite',
        dates: '19 Sep — 23 Sep',
        amount: '$980',
        status: 'Confirmed'
    },
    {
        guest: 'Sophia Wilson',
        room: 'Premium Room',
        dates: '20 Sep — 22 Sep',
        amount: '$620',
        status: 'Pending'
    },
    {
        guest: 'Ethan Miller',
        room: 'Pool Villa',
        dates: '21 Sep — 25 Sep',
        amount: '$1,480',
        status: 'Confirmed'
    }
]

const occupancy = [
    { day: 'Mon', value: 72 },
    { day: 'Tue', value: 81 },
    { day: 'Wed', value: 76 },
    { day: 'Thu', value: 88 },
    { day: 'Fri', value: 93 },
    { day: 'Sat', value: 97 },
    { day: 'Sun', value: 91 }
]

export default function Dashboard() {
    return (
        <section className="dashboard-section">
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <div>
                        <span className="dashboard-eyebrow">
                            OVERVIEW
                        </span>

                        <h1>Good evening, Administrator.</h1>

                        <p>
                            Here is what is happening across Hindia Resort
                            today.
                        </p>
                    </div>

                    <div className="dashboard-header-actions">
                        <button
                            type="button"
                            className="dashboard-date-button"
                        >
                            <svg viewBox="0 0 24 24" fill="none">
                                <rect x="4" y="5" width="16" height="15" rx="2" />
                                <path d="M8 3V7" />
                                <path d="M16 3V7" />
                                <path d="M4 10H20" />
                            </svg>

                            <span>September 2026</span>

                            <svg
                                className="dashboard-date-chevron"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path d="M7 10L12 15L17 10" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="dashboard-stat-grid">
                    {stats.map((stat) => (
                        <div
                            className={`dashboard-stat-card ${stat.tone}`}
                            key={stat.label}
                        >
                            <div className="dashboard-stat-top">
                                <span className="dashboard-stat-icon">
                                    {stat.icon}
                                </span>

                                <span className="dashboard-stat-menu">
                                    <i></i>
                                    <i></i>
                                    <i></i>
                                </span>
                            </div>

                            <span className="dashboard-stat-label">
                                {stat.label}
                            </span>

                            <strong className="dashboard-stat-value">
                                {stat.value}
                            </strong>

                            <div className="dashboard-stat-footer">
                                <span className="dashboard-stat-change">
                                    {stat.change}
                                </span>

                                <span className="dashboard-stat-detail">
                                    {stat.detail}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="dashboard-main-grid">
                    <div className="dashboard-panel dashboard-revenue-panel">
                        <div className="dashboard-panel-header">
                            <div>
                                <span className="dashboard-panel-eyebrow">
                                    FINANCIAL OVERVIEW
                                </span>

                                <h2>Revenue performance</h2>
                            </div>

                            <button
                                type="button"
                                className="dashboard-panel-button"
                            >
                                Last 7 days
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M7 10L12 15L17 10" />
                                </svg>
                            </button>
                        </div>

                        <div className="dashboard-revenue-summary">
                            <strong>$32,840</strong>

                            <span>
                                <i></i>
                                +8.6%
                            </span>

                            <small>this week</small>
                        </div>

                        <div className="dashboard-chart">
                            <div className="dashboard-chart-y">
                                <span>$10k</span>
                                <span>$7.5k</span>
                                <span>$5k</span>
                                <span>$2.5k</span>
                                <span>$0</span>
                            </div>

                            <div className="dashboard-chart-area">
                                <div className="dashboard-chart-grid">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>

                                <svg
                                    className="dashboard-chart-line"
                                    viewBox="0 0 700 250"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M0 190 C55 175 75 200 120 164 C165 128 190 151 235 121 C280 90 308 112 350 95 C390 78 420 110 465 71 C510 34 525 79 575 45 C620 18 655 56 700 20"
                                    />
                                    <path
                                        className="dashboard-chart-fill"
                                        d="M0 190 C55 175 75 200 120 164 C165 128 190 151 235 121 C280 90 308 112 350 95 C390 78 420 110 465 71 C510 34 525 79 575 45 C620 18 655 56 700 20 L700 250 L0 250 Z"
                                    />
                                </svg>

                                <div className="dashboard-chart-point point-1"></div>
                                <div className="dashboard-chart-point point-2"></div>
                                <div className="dashboard-chart-point point-3"></div>
                                <div className="dashboard-chart-point point-4"></div>
                                <div className="dashboard-chart-point point-5"></div>
                                <div className="dashboard-chart-point point-6"></div>
                                <div className="dashboard-chart-point point-7"></div>
                            </div>

                            <div className="dashboard-chart-x">
                                <span>Mon</span>
                                <span>Tue</span>
                                <span>Wed</span>
                                <span>Thu</span>
                                <span>Fri</span>
                                <span>Sat</span>
                                <span>Sun</span>
                            </div>
                        </div>
                    </div>

                    <div className="dashboard-panel dashboard-occupancy-panel">
                        <div className="dashboard-panel-header">
                            <div>
                                <span className="dashboard-panel-eyebrow">
                                    ROOM STATUS
                                </span>

                                <h2>Occupancy</h2>
                            </div>

                            <button
                                type="button"
                                className="dashboard-icon-button"
                            >
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12H19" />
                                    <path d="M12 5L19 12L12 19" />
                                </svg>
                            </button>
                        </div>

                        <div className="dashboard-occupancy-value">
                            <strong>86.4%</strong>
                            <span>Average occupancy</span>
                        </div>

                        <div className="dashboard-occupancy-chart">
                            {occupancy.map((item) => (
                                <div
                                    className="dashboard-occupancy-column"
                                    key={item.day}
                                >
                                    <div className="dashboard-occupancy-bar">
                                        <span
                                            style={{
                                                height: `${item.value}%`
                                            }}
                                        ></span>
                                    </div>

                                    <small>{item.day}</small>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="dashboard-bottom-grid">
                    <div className="dashboard-panel dashboard-bookings-panel">
                        <div className="dashboard-panel-header">
                            <div>
                                <span className="dashboard-panel-eyebrow">
                                    RESERVATIONS
                                </span>

                                <h2>Recent bookings</h2>
                            </div>

                            <button
                                type="button"
                                className="dashboard-text-button"
                            >
                                View all
                                <svg viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12H19" />
                                    <path d="M13 6L19 12L13 18" />
                                </svg>
                            </button>
                        </div>

                        <div className="dashboard-booking-table">
                            <div className="dashboard-booking-row dashboard-booking-head">
                                <span>Guest</span>
                                <span>Room</span>
                                <span>Stay</span>
                                <span>Amount</span>
                                <span>Status</span>
                            </div>

                            {bookings.map((booking) => (
                                <div
                                    className="dashboard-booking-row"
                                    key={`${booking.guest}-${booking.room}`}
                                >
                                    <div className="dashboard-booking-guest">
                                        <span className="dashboard-booking-avatar">
                                            {booking.guest
                                                .charAt(0)}
                                        </span>

                                        <div>
                                            <strong>
                                                {booking.guest}
                                            </strong>

                                            <small>
                                                Guest booking
                                            </small>
                                        </div>
                                    </div>

                                    <span>{booking.room}</span>
                                    <span>{booking.dates}</span>
                                    <strong>{booking.amount}</strong>

                                    <span
                                        className={`dashboard-booking-status ${booking.status.toLowerCase()}`}
                                    >
                                        {booking.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="dashboard-side-stack">
                        <div className="dashboard-panel dashboard-actions-panel">
                            <div className="dashboard-panel-header">
                                <div>
                                    <span className="dashboard-panel-eyebrow">
                                        SHORTCUTS
                                    </span>

                                    <h2>Quick actions</h2>
                                </div>
                            </div>

                            <div className="dashboard-quick-actions">
                                <button type="button">
                                    <span>
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path d="M12 5V19" />
                                            <path d="M5 12H19" />
                                        </svg>
                                    </span>

                                    <div>
                                        <strong>Add product</strong>
                                        <small>Create a new room or service</small>
                                    </div>

                                    <svg
                                        className="dashboard-action-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path d="M5 12H19" />
                                        <path d="M13 6L19 12L13 18" />
                                    </svg>
                                </button>

                                <button type="button">
                                    <span>
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <rect x="4" y="5" width="16" height="15" rx="2" />
                                            <path d="M8 3V7" />
                                            <path d="M16 3V7" />
                                            <path d="M4 10H20" />
                                        </svg>
                                    </span>

                                    <div>
                                        <strong>New booking</strong>
                                        <small>Create a reservation manually</small>
                                    </div>

                                    <svg
                                        className="dashboard-action-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path d="M5 12H19" />
                                        <path d="M13 6L19 12L13 18" />
                                    </svg>
                                </button>

                                <button type="button">
                                    <span>
                                        <svg viewBox="0 0 24 24" fill="none">
                                            <path d="M4 6H20" />
                                            <path d="M7 6V19" />
                                            <path d="M17 6V19" />
                                            <path d="M4 19H20" />
                                            <path d="M10 10H14" />
                                            <path d="M10 14H14" />
                                        </svg>
                                    </span>

                                    <div>
                                        <strong>View reports</strong>
                                        <small>Review property performance</small>
                                    </div>

                                    <svg
                                        className="dashboard-action-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path d="M5 12H19" />
                                        <path d="M13 6L19 12L13 18" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="dashboard-panel dashboard-status-panel">
                            <div className="dashboard-status-heading">
                                <div>
                                    <span className="dashboard-panel-eyebrow">
                                        SYSTEM
                                    </span>

                                    <h2>Operational status</h2>
                                </div>

                                <span className="dashboard-status-dot">
                                    Live
                                </span>
                            </div>

                            <div className="dashboard-system-list">
                                <div>
                                    <span>Booking system</span>
                                    <strong>Operational</strong>
                                </div>

                                <div>
                                    <span>Payment gateway</span>
                                    <strong>Operational</strong>
                                </div>

                                <div>
                                    <span>Property website</span>
                                    <strong>Operational</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}