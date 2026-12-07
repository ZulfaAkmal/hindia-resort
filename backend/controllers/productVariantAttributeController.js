const {
    getAllAttributes,
    findAttributeById
} = require('../models/productVariantAttribute')

async function getAttributes(req, res) {
    try {
        const attributes = await getAllAttributes()

        return res.json({
            success: true,
            data: attributes
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Gagal mengambil data atribut'
        })
    }
}

async function getAttribute(req, res) {
    try {
        const attributeId = Number(req.params.id)

        if (!attributeId) {
            return res.status(400).json({
                success: false,
                message: 'ID atribut tidak valid'
            })
        }

        const attribute = await findAttributeById(
            attributeId
        )

        if (!attribute) {
            return res.status(404).json({
                success: false,
                message: 'Atribut tidak ditemukan'
            })
        }

        return res.json({
            success: true,
            data: attribute
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Gagal mengambil data atribut'
        })
    }
}

module.exports = {
    getAttributes,
    getAttribute
}