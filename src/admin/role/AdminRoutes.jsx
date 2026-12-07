import { Route, Routes } from 'react-router-dom'
import Admin from '../index'
import Dashboard from '../section/dashboard'
import Produk from '../section/produk'
import Order from '../section/order'
import AdminGuard from '../../auth/guards/AdminGuard'

export default function AdminRoutes() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <AdminGuard>
                        <Admin />
                    </AdminGuard>
                }
            >
                <Route index element={<Dashboard />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="produk" element={<Produk />} />
                <Route path="order" element={<Order />} />
            </Route>
        </Routes>
    )
}