import { createContext, useCallback, useMemo, useState } from 'react'
import Toast from './Toast'

export const ToastContext = createContext(null)

export default function ToastProvider({ children }) {
    const [toast, setToast] = useState(null)

    const hideToast = useCallback(() => {
        setToast(null)
    }, [])

    const showToast = useCallback(
        (message, type = 'success', duration = 3000) => {
            setToast({
                id: Date.now(),
                message,
                type
            })

            if (duration > 0) {
                setTimeout(() => {
                    hideToast()
                }, duration)
            }
        },
        [hideToast]
    )

    const value = useMemo(() => ({
        showToast,
        hideToast
    }), [showToast, hideToast])

    return (
        <ToastContext.Provider value={value}>
            {children}

            {toast && (
                <Toast
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                    onClose={hideToast}
                />
            )}
        </ToastContext.Provider>
    )
}