import { NavLink, Outlet } from 'react-router-dom'
import { navigationGroups } from './proses/navigasi'
import useAdminPanel from './proses/useAdminPanel'
import '../css/admin/sidebar.css'
import '../css/admin/dashboard.css'
import '../css/admin/tabelProduk.css'
import '../css/admin/uploadProduk.css'

const icons = {
    dashboard: (
        <svg viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="6" height="6" rx="1" />
            <rect x="14" y="4" width="6" height="6" rx="1" />
            <rect x="4" y="14" width="6" height="6" rx="1" />
            <rect x="14" y="14" width="6" height="6" rx="1" />
        </svg>
    ),
    products: (
        <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 7L12 3L19 7V17L12 21L5 17V7Z" />
            <path d="M5 7L12 11L19 7" />
            <path d="M12 11V21" />
        </svg>
    ),
    orders: (
        <svg viewBox="0 0 24 24" fill="none">
            <path d="M6 4H18V20H6Z" />
            <path d="M9 8H15" />
            <path d="M9 12H15" />
            <path d="M9 16H13" />
        </svg>
    )
}

export default function Admin() {
    const {
        sidebarOpen,
        toggleSidebar,
        handleToolbarAction,
        handleLogout,
        toggleTheme,
        darkMode
    } = useAdminPanel()

    const sidebarState = sidebarOpen ? 'sidebar-open' : 'sidebar-closed'
    const themeState = darkMode ? 'dark-mode' : ''

    return (
        <section className={`admin-section ${sidebarState} ${themeState}`}>
            <aside className="admin-sidebar">
                <div className="admin-sidebar-header">
                    <div className="admin-brand">
                        <div className="admin-brand-logo">
                            H
                        </div>

                        <div className="admin-brand-text">
                            <strong>HINDIA</strong>
                            <span>RESORT</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="admin-collapse-button"
                        onClick={toggleSidebar}
                        aria-label="Toggle sidebar"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                        >
                            <path d="M15 6L9 12L15 18" />
                        </svg>
                    </button>
                </div>

                <div className="admin-sidebar-search">
                    <div className="admin-search">
                        <svg viewBox="0 0 24 24" fill="none">
                            <circle cx="11" cy="11" r="6" />
                            <path d="M16 16L21 21" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Search..."
                        />
                    </div>
                </div>

                <nav className="admin-sidebar-nav">
                    {navigationGroups.map((group) => (
                        <div
                            className="admin-nav-group"
                            key={group.label || 'main'}
                        >
                            {group.label && (
                                <span className="admin-nav-label">
                                    {group.label}
                                </span>
                            )}

                            <div className="admin-nav-items">
                                {group.items.map((item) => (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        className="admin-nav-link"
                                        title={
                                            !sidebarOpen
                                                ? item.label
                                                : undefined
                                        }
                                    >
                                        <span className="admin-nav-icon">
                                            {icons[item.icon]}
                                        </span>

                                        <span className="admin-nav-text">
                                            {item.label}
                                        </span>

                                        {item.badge && (
                                            <span className="admin-nav-badge">
                                                {item.badge}
                                            </span>
                                        )}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="admin-sidebar-footer">
                    <button
                        type="button"
                        className="admin-sidebar-action"
                        onClick={handleLogout}
                        title={!sidebarOpen ? 'Logout' : undefined}
                    >
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M10 5H5V19H10" />
                            <path d="M14 8L19 12L14 16" />
                            <path d="M19 12H9" />
                        </svg>

                        <span>Logout</span>
                    </button>

                    <button
                        type="button"
                        className="admin-theme-toggle"
                        onClick={toggleTheme}
                        title={
                            !sidebarOpen
                                ? 'Change theme'
                                : undefined
                        }
                    >
                        <span className="admin-theme-left">
                            <svg viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2V4" />
                                <path d="M12 20V22" />
                                <path d="M4.93 4.93L6.34 6.34" />
                                <path d="M17.66 17.66L19.07 19.07" />
                                <path d="M2 12H4" />
                                <path d="M20 12H22" />
                                <path d="M4.93 19.07L6.34 17.66" />
                                <path d="M17.66 6.34L19.07 4.93" />
                            </svg>

                            <span>
                                {darkMode
                                    ? 'Dark mode'
                                    : 'Light mode'}
                            </span>
                        </span>

                        <span
                            className={`admin-switch ${
                                darkMode ? 'active' : ''
                            }`}
                        >
                            <i></i>
                        </span>
                    </button>
                </div>
            </aside>

            <div className="admin-workspace">
                <header className="admin-toolbar">
                    <div className="admin-toolbar-left">
                        <button
                            type="button"
                            className="admin-toolbar-button"
                            onClick={toggleSidebar}
                            aria-label="Toggle sidebar"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path d="M5 7H19" />
                                <path d="M5 12H19" />
                                <path d="M5 17H19" />
                            </svg>
                        </button>

                        <div className="admin-toolbar-title">
                            <span>ADMINISTRATION</span>
                            <strong>Hindia Resort</strong>
                        </div>
                    </div>

                    <div className="admin-toolbar-actions">
                        <button
                            type="button"
                            className="admin-toolbar-icon"
                            onClick={() =>
                                handleToolbarAction('notification')
                            }
                            aria-label="Notifications"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path d="M18 9C18 5.7 15.8 3 12 3C8.2 3 6 5.7 6 9C6 15 4 17 4 17H20C20 17 18 15 18 9Z" />
                                <path d="M10 21H14" />
                            </svg>

                            <i></i>
                        </button>

                        <button
                            type="button"
                            className="admin-toolbar-profile"
                            onClick={() =>
                                handleToolbarAction('profile')
                            }
                        >
                            <span className="admin-toolbar-avatar">
                                A
                            </span>

                            <span className="admin-toolbar-profile-text">
                                <strong>Administrator</strong>
                                <small>Admin</small>
                            </span>

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path d="M7 10L12 15L17 10" />
                            </svg>
                        </button>
                    </div>
                </header>

                <main className="admin-content">
                    <section className="admin-page">
                        <div className="admin-container">
                            <Outlet />
                        </div>
                    </section>
                </main>

                <footer className="admin-footer">
                    <div className="admin-footer-left">
                        <span className="admin-footer-brand">
                            Hindia Resort
                        </span>

                        <span className="admin-footer-divider"></span>

                        <span>
                            Administration Panel
                        </span>
                    </div>

                    <div className="admin-footer-right">
                        <span>© 2026</span>

                        <span className="admin-footer-divider"></span>

                        <span className="admin-footer-status">
                            <i></i>
                            System Online
                        </span>
                    </div>
                </footer>
            </div>
        </section>
    )
}