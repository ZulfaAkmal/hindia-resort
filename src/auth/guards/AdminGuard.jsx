import { Navigate } from 'react-router-dom'
import useAdminGuard from '../hooks/useAdminGuard'

export default function AdminGuard({ children }) {
    const {
        checking,
        authenticated
    } = useAdminGuard()

    if (checking) {
        return null
    }

    if (!authenticated) {
        return <Navigate to="/login" replace />
    }

    return children
}