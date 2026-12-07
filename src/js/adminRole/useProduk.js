import { useCallback, useEffect, useState } from 'react'
import useToast from '../../views/components/toast/useToast'
import useProdukPaket from './useProdukPaket'

export default function useProduk() {
    const { showToast } = useToast()

    const {
        paketEnabled,
        paketForm,
        pakets,
        handlePaketToggle,
        handlePaketChange,
        handlePaketItemChange,
        handleAddPaketItem,
        handleRemovePaketItem,
        handleAddPaket,
        handleRemovePaket,
        resetPakets
    } = useProdukPaket()

    const [produk, setProduk] = useState([])
    const [kategori, setKategori] = useState([])
    const [atribut, setAtribut] = useState([])
    const [loading, setLoading] = useState(true)
    const [showUpload, setShowUpload] = useState(false)
    const [gambar, setGambar] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const [form, setForm] = useState({
        kategori_id: '',
        judul: '',
        harga: '',
        ringkasan: '',
        meta_1: '',
        meta_2: '',
        label_aksi: '',
        deskripsi: '',
        slug: '',
        status: 'draft',
        urutan: 0,
        meta_judul: '',
        meta_deskripsi: ''
    })

    const loadProduk = useCallback(async () => {
        try {
            setLoading(true)

            const response = await fetch(
                'http://localhost:3000/api/admin/produk',
                {
                    credentials: 'include'
                }
            )

            const data = await response.json()

            if (response.ok) {
                setProduk(data.data || [])
            }
        } catch (error) {
            console.error(
                'Gagal mengambil data produk:',
                error
            )
        } finally {
            setLoading(false)
        }
    }, [])

    const loadKategori = useCallback(async () => {
        try {
            const response = await fetch(
                'http://localhost:3000/api/admin/kategori',
                {
                    credentials: 'include'
                }
            )

            const data = await response.json()

            if (response.ok && data.success) {
                setKategori(data.data || [])
            }
        } catch (error) {
            console.error(
                'Gagal mengambil data kategori:',
                error
            )
        }
    }, [])

    const loadAtribut = useCallback(async () => {
        try {
            const response = await fetch(
                'http://localhost:3000/api/admin/product-variant-attributes',
                {
                    credentials: 'include'
                }
            )

            const data = await response.json()

            console.log('ATTRIBUTE STATUS:', response.status)
            console.log('ATTRIBUTE RESPONSE:', data)

            if (!response.ok || !data.success) {
                return
            }

            setAtribut(data.data || [])
        } catch (error) {
            console.error(
                'Gagal mengambil data atribut:',
                error
            )
        }
    }, [])

    useEffect(() => {
        loadProduk()
        loadKategori()
        loadAtribut()
    }, [
        loadProduk,
        loadKategori,
        loadAtribut
    ])

    const openUpload = () => {
        setShowUpload(true)
    }

    const closeUpload = () => {
        setShowUpload(false)
    }

    const handleChange = (event) => {
        const { name, value } = event.target

        setForm((current) => ({
            ...current,
            [name]: value
        }))
    }

    const handleEditorChange = (value) => {
        setForm((current) => ({
            ...current,
            deskripsi: value
        }))
    }

    const handleImageChange = (event) => {
        setGambar(event.target.files[0] || null)
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        if (submitting) {
            return
        }

        const startTime = Date.now()

        setSubmitting(true)

        try {
            const formData = new FormData()

            formData.append(
                'kategori_id',
                form.kategori_id
            )

            formData.append(
                'judul',
                form.judul
            )

            formData.append(
                'harga',
                form.harga
            )

            formData.append(
                'ringkasan',
                form.ringkasan
            )

            formData.append(
                'meta_1',
                form.meta_1
            )

            formData.append(
                'meta_2',
                form.meta_2
            )

            formData.append(
                'label_aksi',
                form.label_aksi
            )

            formData.append(
                'deskripsi',
                form.deskripsi
            )

            formData.append(
                'slug',
                form.slug
            )

            formData.append(
                'status',
                form.status
            )

            formData.append(
                'urutan',
                form.urutan
            )

            formData.append(
                'meta_judul',
                form.meta_judul
            )

            formData.append(
                'meta_deskripsi',
                form.meta_deskripsi
            )

            formData.append(
                'memiliki_paket',
                paketEnabled ? '1' : '0'
            )

            if (paketEnabled && pakets.length > 0) {
                formData.append(
                    'pakets',
                    JSON.stringify(pakets)
                )
            }

            if (gambar) {
                formData.append(
                    'gambar',
                    gambar
                )
            }

            const response = await fetch(
                'http://localhost:3000/api/admin/produk',
                {
                    method: 'POST',
                    credentials: 'include',
                    body: formData
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                    'Gagal menyimpan produk'
                )
            }

            const elapsedTime = Date.now() - startTime
            const remainingTime = Math.max(
                2000 - elapsedTime,
                0
            )

            if (remainingTime > 0) {
                await new Promise((resolve) => {
                    setTimeout(resolve, remainingTime)
                })
            }

            await loadProduk()

            resetForm()
            closeUpload()

            showToast(
                'Produk berhasil ditambahkan.',
                'success'
            )
        } catch (error) {
            console.error(
                'Gagal menyimpan produk:',
                error
            )

            const elapsedTime = Date.now() - startTime
            const remainingTime = Math.max(
                2000 - elapsedTime,
                0
            )

            if (remainingTime > 0) {
                await new Promise((resolve) => {
                    setTimeout(resolve, remainingTime)
                })
            }

            showToast(
                error.message ||
                'Gagal menyimpan produk.',
                'error'
            )
        } finally {
            setSubmitting(false)
        }
    }

    const handleEdit = (id) => {
        console.log('Edit:', id)
    }

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Apakah Anda yakin ingin menghapus produk ini?'
        )

        if (!confirmed) {
            return
        }

        try {
            const response = await fetch(
                `http://localhost:3000/api/admin/produk/${id}`,
                {
                    method: 'DELETE',
                    credentials: 'include'
                }
            )

            const data = await response.json()

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message ||
                    'Gagal menghapus produk'
                )
            }

            await loadProduk()

            showToast(
                'Produk berhasil dihapus.',
                'success'
            )
        } catch (error) {
            console.error(
                'Gagal menghapus produk:',
                error
            )

            showToast(
                error.message ||
                'Gagal menghapus produk.',
                'error'
            )
        }
    }

    const resetForm = () => {
        setForm({
            kategori_id: '',
            judul: '',
            harga: '',
            ringkasan: '',
            meta_1: '',
            meta_2: '',
            label_aksi: '',
            deskripsi: '',
            slug: '',
            status: 'draft',
            urutan: 0,
            meta_judul: '',
            meta_deskripsi: ''
        })

        setGambar(null)
        resetPakets()
    }

    const handleCancelUpload = () => {
        resetForm()
        closeUpload()
    }

    const handleTambahPaket = () => {
        const result = handleAddPaket()

        if (!result.success) {
            showToast(
                result.message,
                'error'
            )

            return
        }

        showToast(
            result.message,
            'success'
        )
    }


    return {
        produk,
        kategori,
        atribut,
        loading,
        submitting,
        showUpload,
        form,
        gambar,
        paketEnabled,
        paketForm,
        pakets,
        openUpload,
        closeUpload,
        handleChange,
        handleEditorChange,
        handleImageChange,
        handleSubmit,
        handleEdit,
        handleDelete,
        handleCancelUpload,
        handleTambahPaket,
        loadProduk,
        loadKategori,
        loadAtribut,
        handlePaketToggle,
        handlePaketChange,
        handlePaketItemChange,
        handleAddPaketItem,
        handleRemovePaketItem,
        handleAddPaket,
        handleRemovePaket
    }
}