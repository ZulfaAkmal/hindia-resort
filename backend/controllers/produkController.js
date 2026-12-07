const {
    getAllProducts,
    findProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    updateProductOrder
} = require('../models/produk')

const {
    createProductPackages
} = require('../models/paket')

const {
    saveProductImage,
    deleteProductImage,
    deleteProductFoldersFromProduct
} = require('../utils/productImage')

// Normalisasi slug agar menjadi format yang konsisten
function normalizeSlug(slug) {
    return slug
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
}

// Memvalidasi dan membersihkan data paket produk
function parsePackages(pakets) {
    let parsedPackages

    try {
        parsedPackages = JSON.parse(pakets)
    } catch (error) {
        const validationError = new Error(
            'Format data paket tidak valid'
        )

        validationError.code = 'INVALID_PAKET'

        throw validationError
    }

    if (
        !Array.isArray(parsedPackages) ||
        parsedPackages.length === 0
    ) {
        const validationError = new Error(
            'Minimal satu paket harus ditambahkan'
        )

        validationError.code = 'INVALID_PAKET'

        throw validationError
    }

    const packageNames = new Set()

    const cleanPackages = parsedPackages.map((paket) => {
        const nama = String(
            paket?.nama || ''
        ).trim()

        const harga = Number(
            paket?.harga
        )

        if (!nama) {
            const validationError = new Error(
                'Nama paket wajib diisi'
            )

            validationError.code = 'INVALID_PAKET'

            throw validationError
        }

        if (
            !Number.isFinite(harga) ||
            harga < 0
        ) {
            const validationError = new Error(
                `Harga paket "${nama}" tidak valid`
            )

            validationError.code = 'INVALID_PAKET'

            throw validationError
        }

        const normalizedName =
            nama.toLowerCase()

        // Mencegah nama paket yang sama
        if (
            packageNames.has(
                normalizedName
            )
        ) {
            const validationError = new Error(
                `Nama paket "${nama}" tidak boleh sama`
            )

            validationError.code = 'DUPLICATE_PAKET'

            throw validationError
        }

        packageNames.add(
            normalizedName
        )

        const items = Array.isArray(
            paket?.items
        )
            ? paket.items
            : []

        const attributeIds = new Set()

        // Membersihkan dan memvalidasi atribut setiap paket
        const cleanItems = items.map((item) => {
            const attributeId = Number(
                item?.attribute_id
            )

            const value = String(
                item?.value || ''
            ).trim()

            if (!attributeId) {
                const validationError = new Error(
                    `Jenis atribut pada paket "${nama}" tidak valid`
                )

                validationError.code =
                    'INVALID_PAKET'

                throw validationError
            }

            if (!value) {
                const validationError = new Error(
                    `Value atribut pada paket "${nama}" wajib diisi`
                )

                validationError.code =
                    'INVALID_PAKET'

                throw validationError
            }

            // Mencegah atribut yang sama muncul dua kali dalam satu paket
            if (
                attributeIds.has(
                    attributeId
                )
            ) {
                const validationError = new Error(
                    `Atribut pada paket "${nama}" tidak boleh duplikat`
                )

                validationError.code =
                    'DUPLICATE_PAKET_ITEM'

                throw validationError
            }

            attributeIds.add(
                attributeId
            )

            return {
                attribute_id: attributeId,
                value
            }
        })

        return {
            nama,
            harga,
            items: cleanItems
        }
    })

    return cleanPackages
}

// Controller untuk seluruh proses produk
class ProductController {

    constructor() {
        // Menjaga konteks "this" ketika method dipanggil oleh Express
        this.getProducts =
            this.getProducts.bind(this)

        this.getProduct =
            this.getProduct.bind(this)

        this.createProductAdmin =
            this.createProductAdmin.bind(this)

        this.updateProductAdmin =
            this.updateProductAdmin.bind(this)

        this.deleteProductAdmin =
            this.deleteProductAdmin.bind(this)

        this.reorderProduct =
            this.reorderProduct.bind(this)

        this.uploadProductImage =
            this.uploadProductImage.bind(this)
    }

    // Mengambil seluruh data produk
    async getProducts(req, res) {
        try {
            const products =
                await getAllProducts()

            return res.json({
                success: true,
                data: products
            })
        } catch (error) {
            console.error(error)

            return res.status(500).json({
                success: false,
                message:
                    'Gagal mengambil data produk'
            })
        }
    }

    // Mengambil satu produk berdasarkan ID
    async getProduct(req, res) {
        try {
            const product =
                await findProductById(
                    req.params.id
                )

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message:
                        'Produk tidak ditemukan'
                })
            }

            return res.json({
                success: true,
                data: product
            })
        } catch (error) {
            console.error(error)

            return res.status(500).json({
                success: false,
                message:
                    'Gagal mengambil data produk'
            })
        }
    }

    // Membuat produk baru dari panel admin
    async createProductAdmin(req, res) {
        let uploadedImage = null
        let createdProductId = null

        try {
            const {
                kategori_id,
                judul,
                harga,
                ringkasan,
                meta_1,
                meta_2,
                label_aksi,
                deskripsi,
                slug,
                status,
                urutan,
                meta_judul,
                meta_deskripsi,
                memiliki_paket,
                pakets
            } = req.body

            // Validasi field utama produk
            if (
                !kategori_id ||
                !judul ||
                harga === undefined ||
                harga === '' ||
                !ringkasan ||
                !deskripsi ||
                !slug
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Kategori, judul, harga, ringkasan, deskripsi, dan slug wajib diisi'
                })
            }

            const cleanHarga = Number(harga)

            // Validasi harga utama
            if (
                !Number.isFinite(cleanHarga) ||
                cleanHarga < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Harga utama tidak valid'
                })
            }

            // Thumbnail wajib diunggah
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Thumbnail wajib diunggah'
                })
            }

            const normalizedSlug =
                normalizeSlug(slug)

            if (!normalizedSlug) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Slug tidak valid'
                })
            }

            let parsedPackages = []

            // Jika produk memiliki paket, validasi data paket
            if (memiliki_paket === '1') {
                if (!pakets) {
                    return res.status(400).json({
                        success: false,
                        message:
                            'Data paket wajib diisi'
                    })
                }

                parsedPackages =
                    parsePackages(pakets)
            }

            const cleanTitle = judul.trim()

            // Simpan thumbnail produk
            uploadedImage =
                saveProductImage(
                    req.file,
                    cleanTitle,
                    'thumbnail'
                )

            // Simpan data utama produk ke database
            createdProductId =
                await createProduct({
                    kategori_id,
                    gambar: uploadedImage,
                    judul: cleanTitle,
                    harga: cleanHarga,
                    ringkasan:
                        ringkasan.trim(),
                    meta_1:
                        meta_1?.trim() || null,
                    meta_2:
                        meta_2?.trim() || null,
                    label_aksi:
                        label_aksi?.trim() || null,
                    deskripsi,
                    slug: normalizedSlug,
                    status:
                        status === 'publish'
                            ? 'publish'
                            : 'draft',
                    urutan:
                        Number.isInteger(
                            Number(urutan)
                        )
                            ? Number(urutan)
                            : 0,
                    meta_judul:
                        meta_judul?.trim() ||
                        null,
                    meta_deskripsi:
                        meta_deskripsi?.trim() ||
                        null
                })

            // Simpan paket setelah produk utama berhasil dibuat
            if (
                memiliki_paket === '1' &&
                parsedPackages.length > 0
            ) {
                await createProductPackages(
                    createdProductId,
                    parsedPackages
                )
            }

            return res.status(201).json({
                success: true,
                message:
                    'Produk berhasil ditambahkan',
                data: {
                    id: createdProductId
                }
            })
        } catch (error) {
            console.error(error)

            // Rollback produk jika proses setelah insert gagal
            if (createdProductId) {
                try {
                    await deleteProduct(
                        createdProductId
                    )
                } catch (deleteError) {
                    console.error(
                        'Gagal membatalkan produk:',
                        deleteError
                    )
                }
            }

            // Hapus gambar yang sudah terlanjur diupload
            if (uploadedImage) {
                deleteProductImage(
                    uploadedImage
                )
            }

            if (
                error.code ===
                'ER_DUP_ENTRY'
            ) {
                return res.status(409).json({
                    success: false,
                    message:
                        'Slug produk sudah digunakan'
                })
            }

            if (
                error.code ===
                'ER_NO_REFERENCED_ROW_2'
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Kategori produk tidak valid'
                })
            }

            if (
                error.code ===
                    'INVALID_PAKET' ||
                error.code ===
                    'DUPLICATE_PAKET' ||
                error.code ===
                    'DUPLICATE_PAKET_ITEM'
            ) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                })
            }

            if (
                error.message ===
                'Format gambar harus JPG, PNG, atau WebP'
            ) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                })
            }

            return res.status(500).json({
                success: false,
                message:
                    'Gagal menambahkan produk'
            })
        }
    }

    // Memperbarui data produk berdasarkan ID
    async updateProductAdmin(req, res) {
        let newImage = null

        try {
            const productId = Number(
                req.params.id
            )

            if (!productId) {
                return res.status(400).json({
                    success: false,
                    message:
                        'ID produk tidak valid'
                })
            }

            // Pastikan produk yang akan diperbarui tersedia
            const existingProduct =
                await findProductById(
                    productId
                )

            if (!existingProduct) {
                return res.status(404).json({
                    success: false,
                    message:
                        'Produk tidak ditemukan'
                })
            }

            const {
                kategori_id,
                judul,
                harga,
                ringkasan,
                meta_1,
                meta_2,
                label_aksi,
                deskripsi,
                slug,
                status,
                urutan,
                meta_judul,
                meta_deskripsi
            } = req.body

            // Validasi field utama
            if (
                !kategori_id ||
                !judul ||
                harga === undefined ||
                harga === '' ||
                !ringkasan ||
                !deskripsi ||
                !slug
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Kategori, judul, harga, ringkasan, deskripsi, dan slug wajib diisi'
                })
            }

            const cleanHarga = Number(harga)

            if (
                !Number.isFinite(cleanHarga) ||
                cleanHarga < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Harga utama tidak valid'
                })
            }

            const normalizedSlug =
                normalizeSlug(slug)

            if (!normalizedSlug) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Slug tidak valid'
                })
            }

            const cleanTitle = judul.trim()
            const oldImage =
                existingProduct.gambar

            // Jika ada gambar baru, simpan gambar tersebut
            if (req.file) {
                newImage =
                    saveProductImage(
                        req.file,
                        cleanTitle,
                        'thumbnail'
                    )
            }

            // Perbarui data produk
            const updated =
                await updateProduct(
                    productId,
                    {
                        kategori_id,
                        gambar:
                            newImage ||
                            oldImage,
                        judul: cleanTitle,
                        harga: cleanHarga,
                        ringkasan:
                            ringkasan.trim(),
                        meta_1:
                            meta_1?.trim() ||
                            null,
                        meta_2:
                            meta_2?.trim() ||
                            null,
                        label_aksi:
                            label_aksi?.trim() ||
                            null,
                        deskripsi,
                        slug: normalizedSlug,
                        status:
                            status === 'publish'
                                ? 'publish'
                                : 'draft',
                        urutan:
                            Number.isInteger(
                                Number(urutan)
                            )
                                ? Number(urutan)
                                : 0,
                        meta_judul:
                            meta_judul?.trim() ||
                            null,
                        meta_deskripsi:
                            meta_deskripsi?.trim() ||
                            null
                    }
                )

            if (!updated) {
                if (newImage) {
                    deleteProductImage(
                        newImage
                    )
                }

                return res.status(404).json({
                    success: false,
                    message:
                        'Produk tidak ditemukan'
                })
            }

            // Hapus gambar lama setelah gambar baru berhasil digunakan
            if (
                newImage &&
                oldImage &&
                oldImage !== newImage
            ) {
                deleteProductImage(
                    oldImage
                )
            }

            return res.json({
                success: true,
                message:
                    'Produk berhasil diperbarui'
            })
        } catch (error) {
            console.error(error)

            // Hapus gambar baru jika proses update gagal
            if (newImage) {
                deleteProductImage(
                    newImage
                )
            }

            if (
                error.code ===
                'ER_DUP_ENTRY'
            ) {
                return res.status(409).json({
                    success: false,
                    message:
                        'Slug produk sudah digunakan'
                })
            }

            if (
                error.code ===
                'ER_NO_REFERENCED_ROW_2'
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Kategori tidak valid'
                })
            }

            if (
                error.message ===
                'Format gambar harus JPG, PNG, atau WebP'
            ) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                })
            }

            return res.status(500).json({
                success: false,
                message:
                    'Gagal memperbarui produk'
            })
        }
    }

    // Menghapus produk berdasarkan ID
    async deleteProductAdmin(req, res) {
        try {
            const productId = Number(
                req.params.id
            )

            if (!productId) {
                return res.status(400).json({
                    success: false,
                    message:
                        'ID produk tidak valid'
                })
            }

            // Ambil produk terlebih dahulu untuk mendapatkan data gambar
            const existingProduct =
                await findProductById(
                    productId
                )

            if (!existingProduct) {
                return res.status(404).json({
                    success: false,
                    message:
                        'Produk tidak ditemukan'
                })
            }

            const deleted =
                await deleteProduct(
                    productId
                )

            if (!deleted) {
                return res.status(404).json({
                    success: false,
                    message:
                        'Produk tidak ditemukan'
                })
            }

            // Hapus seluruh folder gambar yang berkaitan dengan produk
            deleteProductFoldersFromProduct(
                existingProduct.gambar,
                existingProduct.deskripsi
            )

            return res.json({
                success: true,
                message:
                    'Produk berhasil dihapus'
            })
        } catch (error) {
            console.error(error)

            return res.status(500).json({
                success: false,
                message:
                    'Gagal menghapus produk'
            })
        }
    }

    // Mengubah urutan tampilan produk
    async reorderProduct(req, res) {
        try {
            const productId = Number(
                req.params.id
            )

            const { urutan } = req.body

            if (
                !productId ||
                !Number.isInteger(
                    Number(urutan)
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Data urutan tidak valid'
                })
            }

            const updated =
                await updateProductOrder(
                    productId,
                    Number(urutan)
                )

            if (!updated) {
                return res.status(404).json({
                    success: false,
                    message:
                        'Produk tidak ditemukan'
                })
            }

            return res.json({
                success: true,
                message:
                    'Urutan produk berhasil diperbarui'
            })
        } catch (error) {
            console.error(error)

            return res.status(500).json({
                success: false,
                message:
                    'Gagal memperbarui urutan produk'
            })
        }
    }

    // Mengunggah gambar pendukung produk dari editor
    async uploadProductImage(req, res) {
        try {
            const { judul } = req.body

            if (!judul?.trim()) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Judul produk wajib diisi'
                })
            }

            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message:
                        'Gambar wajib diunggah'
                })
            }

            const imagePath =
                saveProductImage(
                    req.file,
                    judul.trim(),
                    'image'
                )

            return res.status(201).json({
                success: true,
                message:
                    'Gambar berhasil diunggah',
                data: {
                    url:
                        `http://localhost:3000${imagePath}`
                }
            })
        } catch (error) {
            console.error(error)

            if (
                error.message ===
                'Format gambar harus JPG, PNG, atau WebP'
            ) {
                return res.status(400).json({
                    success: false,
                    message: error.message
                })
            }

            return res.status(500).json({
                success: false,
                message:
                    'Gagal mengunggah gambar'
            })
        }
    }
}

// Membuat satu object controller dari class ProductController
module.exports =
    new ProductController()