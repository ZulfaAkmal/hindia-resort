import { Navigate } from 'react-router-dom'
import usePublicGuard from '../hooks/usePublicGuard'

export default function PublicGuard({ children }) {
    const {
        checking,
        authenticated
    } = usePublicGuard()

    if (checking) {
        return null
    }

    if (authenticated) {
        return <Navigate to="/admin/dashboard" replace />
    }

    return children
}