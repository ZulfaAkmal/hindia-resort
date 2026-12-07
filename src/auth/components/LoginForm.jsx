import useLogin from '../hooks/useLogin'
import '../../css/login.css'

export default function LoginForm() {
    const {
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        togglePassword,
        loading,
        handleSubmit
    } = useLogin()

    return (
        <main className="auth-page">
            <div className="auth-container">
                <div className="auth-content">
                    <span className="auth-eyebrow">
                        ADMINISTRATION
                    </span>

                    <h1>Welcome back.</h1>

                    <p className="auth-description">
                        Sign in to access the Aurelia Hotel administration
                        dashboard.
                    </p>

                    <form
                        className="auth-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="auth-field">
                            <label htmlFor="email">
                                Email address
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                placeholder="admin@aureliahotel.com"
                                autoComplete="email"
                                disabled={loading}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <div className="auth-field-header">
                                <label htmlFor="password">
                                    Password
                                </label>

                                <button
                                    type="button"
                                    className="auth-password-toggle"
                                    onClick={togglePassword}
                                    disabled={loading}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>

                            <div className="auth-password-wrapper">
                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? 'text'
                                            : 'password'
                                    }
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    disabled={loading}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="auth-spinner"></span>
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                <>
                                    <span>Sign In</span>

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
                                </>
                            )}
                        </button>
                    </form>

                    <div className="auth-footer-note">
                        <span>Authorized personnel only</span>

                        <span className="auth-footer-dot"></span>

                        <span>Aurelia Hotel & Resort</span>
                    </div>
                </div>
            </div>
        </main>
    )
}