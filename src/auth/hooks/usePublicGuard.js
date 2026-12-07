import { useEffect, useState } from 'react'
import { getCurrentAdmin } from '../../services/authService'

export default function usePublicGuard() {
    const [checking, setChecking] = useState(true)
    const [authenticated, setAuthenticated] = useState(false)

    useEffect(() => {
        let active = true

        const checkSession = async () => {
            try {
                const admin = await getCurrentAdmin()

                if (!active) {
                    return
                }

                setAuthenticated(!!admin)
            } catch (error) {
                console.error('Public session check gagal:', error)

                if (!active) {
                    return
                }

                setAuthenticated(false)
            } finally {
                if (active) {
                    setChecking(false)
                }
            }
        }

        checkSession()

        return () => {
            active = false
        }
    }, [])

    return {
        checking,
        authenticated
    }
}