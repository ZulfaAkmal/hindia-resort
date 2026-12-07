import { useState } from 'react'

function useProdukPaket() {
    const [paketEnabled, setPaketEnabled] = useState(false)

    const [paketForm, setPaketForm] = useState({
        nama: '',
        harga: '',
        items: []
    })

    const [pakets, setPakets] = useState([])

    const handlePaketToggle = (event) => {
        setPaketEnabled(event.target.checked)
    }

    const handlePaketChange = (event) => {
        const { name, value } = event.target

        setPaketForm((current) => ({
            ...current,
            [name]: value
        }))
    }

    const handlePaketItemChange = (
        itemId,
        name,
        value
    ) => {
        setPaketForm((current) => ({
            ...current,
            items: current.items.map((item) =>
                item.id === itemId
                    ? {
                          ...item,
                          [name]: value
                      }
                    : item
            )
        }))
    }

    const handleAddPaketItem = () => {
        setPaketForm((current) => ({
            ...current,
            items: [
                ...current.items,
                {
                    id: crypto.randomUUID(),
                    attribute_id: '',
                    value: ''
                }
            ]
        }))
    }

    const handleRemovePaketItem = (itemId) => {
        setPaketForm((current) => ({
            ...current,
            items: current.items.filter(
                (item) => item.id !== itemId
            )
        }))
    }

    const handleAddPaket = () => {
        const nama = paketForm.nama.trim()
        const harga = paketForm.harga

        if (!nama || harga === '') {
            return false
        }

        const hargaNumber = Number(harga)

        if (
            !Number.isFinite(hargaNumber) ||
            hargaNumber < 0
        ) {
            return false
        }

        const validItems = paketForm.items.filter(
            (item) =>
                item.attribute_id &&
                item.value.trim()
        )

        const attributeIds = validItems.map(
            (item) => String(item.attribute_id)
        )

        const duplicateAttribute =
            new Set(attributeIds).size !==
            attributeIds.length

        if (duplicateAttribute) {
            return false
        }

        const duplicatePackage = pakets.some(
            (item) =>
                item.nama.toLowerCase() ===
                nama.toLowerCase()
        )

        if (duplicatePackage) {
            return false
        }

        setPakets((current) => [
            ...current,
            {
                id: crypto.randomUUID(),
                nama,
                harga: hargaNumber,
                items: validItems.map((item) => ({
                    attribute_id:
                        Number(item.attribute_id),
                    value: item.value.trim()
                }))
            }
        ])

        setPaketForm({
            nama: '',
            harga: '',
            items: []
        })

        return true
    }

    const handleRemovePaket = (paketId) => {
        setPakets((current) =>
            current.filter(
                (paket) => paket.id !== paketId
            )
        )
    }

    const resetPakets = () => {
        setPaketEnabled(false)

        setPaketForm({
            nama: '',
            harga: '',
            items: []
        })

        setPakets([])
    }

    const formatHarga = (harga) => {
        return new Intl.NumberFormat(
            'id-ID'
        ).format(
            Number(harga) || 0
        )
    }

    return {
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
        resetPakets,
        formatHarga
    }
}

export default useProdukPaket