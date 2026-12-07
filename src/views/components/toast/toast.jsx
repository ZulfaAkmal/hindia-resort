import './toast.css'

export default function Toast({
    message,
    type = 'success',
    onClose
}) {
    return (
        <div className={`app-toast app-toast-${type}`}>
            <div className="app-toast-icon">
                {type === 'success' && '✓'}
                {type === 'error' && '×'}
                {type === 'warning' && '!'}
                {type === 'info' && 'i'}
            </div>

            <div className="app-toast-message">
                {message}
            </div>

            <button
                type="button"
                className="app-toast-close"
                onClick={onClose}
                aria-label="Tutup notifikasi"
            >
                ×
            </button>
        </div>
    )
}