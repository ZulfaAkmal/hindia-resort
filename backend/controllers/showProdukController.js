const {
    getPublishedProducts
} = require('../models/users/showProduk')

async function showProducts(req, res) {
    try {
        const products = await getPublishedProducts()

        return res.json({
            success: true,
            data: products
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Gagal mengambil data produk'
        })
    }
}

module.exports = {
    showProducts
}