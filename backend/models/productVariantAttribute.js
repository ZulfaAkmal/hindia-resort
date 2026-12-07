const db = require('../config/database')

async function getAllAttributes() {
    const [rows] = await db.query(`
        SELECT
            id,
            nama
        FROM product_variant_attributes
        ORDER BY id ASC
    `)

    return rows
}

async function findAttributeById(id) {
    const [rows] = await db.query(`
        SELECT
            id,
            nama
        FROM product_variant_attributes
        WHERE id = ?
        LIMIT 1
    `, [id])

    return rows[0] || null
}

module.exports = {
    getAllAttributes,
    findAttributeById
}