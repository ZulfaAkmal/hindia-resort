const db = require('../config/database')

async function getPackagesByProductId(produkId) {
    const [rows] = await db.query(`
        SELECT
            paket.id,
            paket.produk_id,
            paket.nama,
            paket.harga,
            paket.status,
            paket.created_at,
            paket.updated_at
        FROM paket
        WHERE paket.produk_id = ?
        ORDER BY paket.id ASC
    `, [produkId])

    return rows
}

async function getPackageItemsByPackageId(paketId) {
    const [rows] = await db.query(`
        SELECT
            paket_item.id,
            paket_item.paket_id,
            paket_item.attribute_id,
            product_variant_attributes.nama AS attribute_nama,
            paket_item.value,
            paket_item.created_at,
            paket_item.updated_at
        FROM paket_item
        INNER JOIN product_variant_attributes
            ON paket_item.attribute_id =
               product_variant_attributes.id
        WHERE paket_item.paket_id = ?
        ORDER BY paket_item.id ASC
    `, [paketId])

    return rows
}

async function createProductPackages(
    produkId,
    pakets
) {
    for (const paket of pakets) {
        const [packageResult] = await db.query(`
            INSERT INTO paket (
                produk_id,
                nama,
                harga,
                status
            ) VALUES (?, ?, ?, ?)
        `, [
            produkId,
            paket.nama,
            paket.harga,
            'active'
        ])

        const paketId =
            packageResult.insertId

        if (
            Array.isArray(paket.items) &&
            paket.items.length > 0
        ) {
            for (const item of paket.items) {
                await db.query(`
                    INSERT INTO paket_item (
                        paket_id,
                        attribute_id,
                        value
                    ) VALUES (?, ?, ?)
                `, [
                    paketId,
                    item.attribute_id,
                    item.value
                ])
            }
        }
    }
}

async function getProductPackages(
    produkId
) {
    const packages =
        await getPackagesByProductId(
            produkId
        )

    for (const paket of packages) {
        paket.items =
            await getPackageItemsByPackageId(
                paket.id
            )
    }

    return packages
}

async function deleteProductPackages(
    produkId
) {
    const [result] = await db.query(`
        DELETE FROM paket
        WHERE produk_id = ?
    `, [produkId])

    return result.affectedRows > 0
}

module.exports = {
    getPackagesByProductId,
    getPackageItemsByPackageId,
    createProductPackages,
    getProductPackages,
    deleteProductPackages
}