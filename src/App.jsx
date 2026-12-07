import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './views/layouts/MainLayout'
import Home from './views/pages/home'
import Login from './auth/pages/login'
import AdminRoutes from './admin/role/AdminRoutes'
import PublicGuard from './auth/guards/PublicGuard'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <PublicGuard>
                            <MainLayout>
                                <Home />
                            </MainLayout>
                        </PublicGuard>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <PublicGuard>
                            <Login />
                        </PublicGuard>
                    }
                />

                <Route
                    path="/admin/*"
                    element={<AdminRoutes />}
                />
            </Routes>
        </BrowserRouter>
    )
}