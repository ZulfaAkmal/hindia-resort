const multer = require('multer')

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp'
    ]

    if (!allowedTypes.includes(file.mimetype)) {
        return cb(
            new Error(
                'Format gambar harus JPG, PNG, atau WebP'
            )
        )
    }

    cb(null, true)
}

const uploadProdukGambar = multer({
    storage: multer.memoryStorage(),
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
})

module.exports = uploadProdukGambar