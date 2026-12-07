const db = require('../config/database')

async function getAllCategories() {
    const [rows] = await db.query(
        'SELECT id, nama, slug FROM kategori ORDER BY nama ASC'
    )

    return rows
}

async function findCategoryById(id) {
    const [rows] = await db.query(
        'SELECT id, nama, slug FROM kategori WHERE id = ? LIMIT 1',
        [id]
    )

    return rows[0] || null
}

module.exports = {
    getAllCategories,
    findCategoryById
}