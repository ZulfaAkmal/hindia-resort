const db = require('../config/database')

async function getAllProducts() {
    const [rows] = await db.query(`
        SELECT
            produk.id,
            produk.kategori_id,
            kategori.nama AS kategori,
            kategori.slug AS kategori_slug,
            produk.gambar,
            produk.judul,
            produk.harga,
            produk.ringkasan,
            produk.meta_1,
            produk.meta_2,
            produk.label_aksi,
            produk.deskripsi,
            produk.slug,
            produk.status,
            produk.urutan,
            produk.meta_judul,
            produk.meta_deskripsi,
            produk.created_at,
            produk.updated_at
        FROM produk
        INNER JOIN kategori
            ON produk.kategori_id = kategori.id
        ORDER BY produk.urutan ASC, produk.created_at DESC
    `)

    return rows
}

async function findProductById(id) {
    const [rows] = await db.query(`
        SELECT
            produk.id,
            produk.kategori_id,
            kategori.nama AS kategori,
            kategori.slug AS kategori_slug,
            produk.gambar,
            produk.judul,
            produk.harga,
            produk.ringkasan,
            produk.meta_1,
            produk.meta_2,
            produk.label_aksi,
            produk.deskripsi,
            produk.slug,
            produk.status,
            produk.urutan,
            produk.meta_judul,
            produk.meta_deskripsi,
            produk.created_at,
            produk.updated_at
        FROM produk
        INNER JOIN kategori
            ON produk.kategori_id = kategori.id
        WHERE produk.id = ?
        LIMIT 1
    `, [id])

    return rows[0] || null
}

async function findProductBySlug(slug) {
    const [rows] = await db.query(`
        SELECT
            produk.id,
            produk.kategori_id,
            kategori.nama AS kategori,
            kategori.slug AS kategori_slug,
            produk.gambar,
            produk.judul,
            produk.harga,
            produk.ringkasan,
            produk.meta_1,
            produk.meta_2,
            produk.label_aksi,
            produk.deskripsi,
            produk.slug,
            produk.status,
            produk.urutan,
            produk.meta_judul,
            produk.meta_deskripsi,
            produk.created_at,
            produk.updated_at
        FROM produk
        INNER JOIN kategori
            ON produk.kategori_id = kategori.id
        WHERE produk.slug = ?
        LIMIT 1
    `, [slug])

    return rows[0] || null
}

async function createProduct(data) {
    const {
        kategori_id,
        gambar,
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
    } = data

    const [result] = await db.query(`
        INSERT INTO produk (
            kategori_id,
            gambar,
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
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
        kategori_id,
        gambar,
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
    ])

    return result.insertId
}

async function updateProduct(id, data) {
    const {
        kategori_id,
        gambar,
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
    } = data

    const [result] = await db.query(`
        UPDATE produk
        SET
            kategori_id = ?,
            gambar = ?,
            judul = ?,
            harga = ?,
            ringkasan = ?,
            meta_1 = ?,
            meta_2 = ?,
            label_aksi = ?,
            deskripsi = ?,
            slug = ?,
            status = ?,
            urutan = ?,
            meta_judul = ?,
            meta_deskripsi = ?
        WHERE id = ?
    `, [
        kategori_id,
        gambar,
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
        id
    ])

    return result.affectedRows > 0
}

async function deleteProduct(id) {
    const [result] = await db.query(
        'DELETE FROM produk WHERE id = ?',
        [id]
    )

    return result.affectedRows > 0
}

async function updateProductOrder(id, urutan) {
    const [result] = await db.query(
        'UPDATE produk SET urutan = ? WHERE id = ?',
        [urutan, id]
    )

    return result.affectedRows > 0
}

module.exports = {
    getAllProducts,
    findProductById,
    findProductBySlug,
    createProduct,
    updateProduct,
    deleteProduct,
    updateProductOrder
}