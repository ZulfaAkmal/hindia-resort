import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearAdminAuth } from '../../auth/utils/adminAuth'
import { logoutAdmin } from '../../services/authService'
import useToast from '../../views/components/toast/useToast'

const SIDEBAR_STORAGE_KEY = 'adminSidebarOpen'

function isMobileScreen() {
    return window.matchMedia('(max-width: 800px)').matches
}

function getInitialSidebarState() {
    if (typeof window === 'undefined') {
        return true
    }

    if (isMobileScreen()) {
        return false
    }

    const savedState = localStorage.getItem(SIDEBAR_STORAGE_KEY)

    if (savedState === null) {
        return true
    }

    return savedState === 'true'
}

export default function useAdminPanel() {
    const navigate = useNavigate()
    const { showToast } = useToast()

    const [sidebarOpen, setSidebarOpen] = useState(getInitialSidebarState)
    const [darkMode, setDarkMode] = useState(false)

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 800px)')

        const handleScreenChange = (event) => {
            if (event.matches) {
                setSidebarOpen(false)
                return
            }

            const savedState = localStorage.getItem(SIDEBAR_STORAGE_KEY)

            if (savedState === null) {
                setSidebarOpen(true)
                return
            }

            setSidebarOpen(savedState === 'true')
        }

        mediaQuery.addEventListener('change', handleScreenChange)

        return () => {
            mediaQuery.removeEventListener('change', handleScreenChange)
        }
    }, [])

    const toggleSidebar = () => {
        const mobile = isMobileScreen()

        setSidebarOpen((current) => {
            const nextState = !current

            if (!mobile) {
                localStorage.setItem(
                    SIDEBAR_STORAGE_KEY,
                    String(nextState)
                )
            }

            return nextState
        })
    }

    const toggleTheme = () => {
        setDarkMode((current) => !current)
    }

    const handleToolbarAction = (action) => {
        console.log(`Toolbar action: ${action}`)
    }

    const handleLogout = async () => {
        try {
            await logoutAdmin()

            showToast(
                'Berhasil logout.',
                'success'
            )
        } catch (error) {
            console.error(
                'Logout gagal:',
                error
            )

            showToast(
                'Logout gagal.',
                'error'
            )
        } finally {
            clearAdminAuth()

            navigate('/login', {
                replace: true
            })
        }
    }

    return {
        sidebarOpen,
        toggleSidebar,
        handleToolbarAction,
        handleLogout,
        toggleTheme,
        darkMode
    }
}