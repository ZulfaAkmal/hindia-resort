const {
    getAllCategories
} = require('../models/kategori')

async function getCategories(req, res) {
    try {
        const categories = await getAllCategories()

        return res.json({
            success: true,
            data: categories
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Gagal mengambil data kategori'
        })
    }
}

module.exports = {
    getCategories
}