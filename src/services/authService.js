export async function loginAdmin(email, password) {
    const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
            email,
            password
        })
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || 'Login gagal')
    }

    return data
}

export async function logoutAdmin() {
    const response = await fetch('http://localhost:3000/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.message || 'Logout gagal')
    }

    return data
}

export async function getCurrentAdmin() {
    const response = await fetch(
        'http://localhost:3000/api/auth/me',
        {
            method: 'GET',
            credentials: 'include'
        }
    )

    const data = await response.json()

    if (response.status === 401) {
        return null
    }

    if (!response.ok) {
        throw new Error(
            data.message || 'Gagal memeriksa session'
        )
    }

    return data.data
}