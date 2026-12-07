const express = require('express')

const {
    showProducts
} = require('../../controllers/showProdukController')

const router = express.Router()

router.get(
    '/produk',
    showProducts
)

module.exports = router