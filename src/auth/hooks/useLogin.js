import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginAdmin } from '../../services/authService'
import useToast from '../../views/components/toast/useToast'

export default function useLogin() {
    const navigate = useNavigate()
    const { showToast } = useToast()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()

        setLoading(true)

        const startTime = Date.now()

        try {
            await loginAdmin(email, password)

            const elapsedTime = Date.now() - startTime
            const remainingTime = Math.max(2000 - elapsedTime, 0)

            await new Promise((resolve) => {
                setTimeout(resolve, remainingTime)
            })

            showToast('Login berhasil', 'success')

            navigate('/admin/dashboard')
        } catch (error) {
            const elapsedTime = Date.now() - startTime
            const remainingTime = Math.max(2000 - elapsedTime, 0)

            await new Promise((resolve) => {
                setTimeout(resolve, remainingTime)
            })

            showToast(
                error.message || 'Login gagal',
                'error'
            )
        } finally {
            setLoading(false)
        }
    }

    const togglePassword = () => {
        setShowPassword((current) => !current)
    }

    return {
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        togglePassword,
        loading,
        handleSubmit
    }
}