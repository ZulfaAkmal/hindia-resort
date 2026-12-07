const express = require('express')

const requireAdmin = require('../middleware/requireAdmin')

const {
    getCategories
} = require('../controllers/kategoriController')

const {
    getProducts,
    getProduct,
    createProductAdmin,
    updateProductAdmin,
    deleteProductAdmin,
    reorderProduct,
    uploadProductImage
} = require('../controllers/produkController')

const {
    getAttributes
} = require('../controllers/productVariantAttributeController')

const uploadProdukThumbnail = require('../middleware/uploadProdukThumbnail')
const uploadProdukGambar = require('../middleware/uploadProdukGambar')

const router = express.Router()

router.get(
    '/session-test',
    requireAdmin,
    (req, res) => {
        res.json({
            success: true,
            message: 'Admin session valid',
            data: req.session.admin
        })
    }
)

router.get(
    '/kategori',
    requireAdmin,
    getCategories
)

router.get(
    '/product-variant-attributes',
    requireAdmin,
    getAttributes
)

router.get(
    '/produk',
    requireAdmin,
    getProducts
)

router.post(
    '/produk/upload-image',
    requireAdmin,
    uploadProdukGambar.single('upload'),
    uploadProductImage
)

router.get(
    '/produk/:id',
    requireAdmin,
    getProduct
)

router.post(
    '/produk',
    requireAdmin,
    uploadProdukThumbnail.single('gambar'),
    createProductAdmin
)

router.put(
    '/produk/:id',
    requireAdmin,
    uploadProdukThumbnail.single('gambar'),
    updateProductAdmin
)

router.delete(
    '/produk/:id',
    requireAdmin,
    deleteProductAdmin
)

router.patch(
    '/produk/:id/urutan',
    requireAdmin,
    reorderProduct
)

module.exports = router