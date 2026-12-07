import useToast from './useToast'

export default function ToastTest() {
    const { showToast } = useToast()

    return (
        <button
            type="button"
            onClick={() => showToast('Toast berhasil berjalan', 'success')}
        >
            Test Toast
        </button>
    )
}