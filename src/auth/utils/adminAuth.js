const ADMIN_AUTH_KEY = 'adminAuth'
const ADMIN_USER_KEY = 'adminUser'

export function setAdminAuth(data) {
    localStorage.setItem(ADMIN_AUTH_KEY, 'true')

    if (data) {
        localStorage.setItem(
            ADMIN_USER_KEY,
            JSON.stringify(data)
        )
    }
}

export function getAdminAuth() {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true'
}

export function getAdminUser() {
    const data = localStorage.getItem(ADMIN_USER_KEY)

    if (!data) {
        return null
    }

    try {
        return JSON.parse(data)
    } catch {
        localStorage.removeItem(ADMIN_USER_KEY)
        return null
    }
}

export function isAdminAuthenticated() {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true'
}

export function clearAdminAuth() {
    localStorage.removeItem(ADMIN_AUTH_KEY)
    localStorage.removeItem(ADMIN_USER_KEY)
}