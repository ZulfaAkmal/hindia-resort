const db = require('../../config/database')

async function getPublishedProducts() {
    const [rows] = await db.query(`
        SELECT
            p.id,
            p.gambar,
            p.judul,
            p.ringkasan,
            p.meta_1,
            p.meta_2,
            p.label_aksi,
            p.deskripsi,
            p.slug,
            p.urutan,
            k.nama AS kategori,
            k.slug AS kategori_slug
        FROM produk p
        INNER JOIN kategori k
            ON k.id = p.kategori_id
        WHERE p.status = 'publish'
        ORDER BY p.urutan ASC, p.created_at DESC
    `)

    return rows
}

module.exports = {
    getPublishedProducts
}