const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const uploadRoot = path.join(
    __dirname,
    '../public/uploads'
)

function normalizeProductFolder(title) {
    return title
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'produk'
}

function getProductDirectory(title) {
    const folder = normalizeProductFolder(title)

    return {
        folder,
        directory: path.join(uploadRoot, folder)
    }
}

function ensureProductDirectory(title) {
    const { folder, directory } = getProductDirectory(title)

    fs.mkdirSync(directory, {
        recursive: true
    })

    return {
        folder,
        directory
    }
}

function generateImageFilename(prefix, originalName) {
    const extension = path.extname(originalName).toLowerCase()
    const random = crypto.randomBytes(8).toString('hex')

    return `${prefix}-${Date.now()}-${random}${extension}`
}

function saveProductImage(file, title, prefix = 'image') {
    if (!file) {
        return null
    }

    const {
        folder,
        directory
    } = ensureProductDirectory(title)

    const filename = generateImageFilename(
        prefix,
        file.originalname
    )

    const filePath = path.join(
        directory,
        filename
    )

    fs.writeFileSync(
        filePath,
        file.buffer
    )

    return `/uploads/${folder}/${filename}`
}

function deleteProductImage(imagePath) {
    if (!imagePath) {
        return
    }

    const normalizedPath = imagePath.replace(/^\/+/, '')

    if (!normalizedPath.startsWith('uploads/')) {
        return
    }

    const fullPath = path.resolve(
        __dirname,
        '../public',
        normalizedPath
    )

    const resolvedRoot = path.resolve(uploadRoot)

    if (
        !fullPath.startsWith(
            `${resolvedRoot}${path.sep}`
        )
    ) {
        return
    }

    if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath)
    }
}

function deleteProductDirectory(title) {
    const { directory } = getProductDirectory(title)

    if (fs.existsSync(directory)) {
        fs.rmSync(directory, {
            recursive: true,
            force: true
        })
    }
}

function deleteProductFolderByImagePath(imagePath) {
    if (!imagePath) {
        return
    }

    const normalizedPath = imagePath.replace(/^\/+/, '')

    if (!normalizedPath.startsWith('uploads/')) {
        return
    }

    const relativeDirectory = path.dirname(normalizedPath)

    if (
        !relativeDirectory.startsWith('uploads/')
    ) {
        return
    }

    const directory = path.resolve(
        __dirname,
        '../public',
        relativeDirectory
    )

    const resolvedRoot = path.resolve(uploadRoot)

    if (
        directory === resolvedRoot ||
        !directory.startsWith(
            `${resolvedRoot}${path.sep}`
        )
    ) {
        return
    }

    if (fs.existsSync(directory)) {
        fs.rmSync(directory, {
            recursive: true,
            force: true
        })
    }
}

function deleteProductFoldersFromProduct(gambar, deskripsi) {
    const imagePaths = []

    if (gambar) {
        imagePaths.push(gambar)
    }

    if (deskripsi) {
        const matches = deskripsi.match(
            /\/uploads\/[^"'<>\\s]+/g
        ) || []

        imagePaths.push(...matches)
    }

    const folders = new Set()

    for (const imagePath of imagePaths) {
        const normalizedPath = imagePath
            .replace(/^https?:\/\/[^/]+/i, '')
            .replace(/^\/+/, '')

        if (!normalizedPath.startsWith('uploads/')) {
            continue
        }

        const relativeDirectory = path.dirname(
            normalizedPath
        )

        if (
            !relativeDirectory.startsWith('uploads/')
        ) {
            continue
        }

        const folderName = relativeDirectory
            .slice('uploads/'.length)

        if (
            !folderName ||
            folderName.includes('/')
        ) {
            continue
        }

        folders.add(folderName)
    }

    const resolvedRoot = path.resolve(uploadRoot)

    for (const folderName of folders) {
        const directory = path.resolve(
            uploadRoot,
            folderName
        )

        if (
            directory === resolvedRoot ||
            !directory.startsWith(
                `${resolvedRoot}${path.sep}`
            )
        ) {
            continue
        }

        if (fs.existsSync(directory)) {
            fs.rmSync(directory, {
                recursive: true,
                force: true
            })
        }
    }
}

function moveProductDirectory(oldTitle, newTitle) {
    const oldData = getProductDirectory(oldTitle)
    const newData = getProductDirectory(newTitle)

    if (
        oldData.directory === newData.directory ||
        !fs.existsSync(oldData.directory)
    ) {
        return newData
    }

    if (fs.existsSync(newData.directory)) {
        throw new Error(
            'Folder produk tujuan sudah digunakan'
        )
    }

    fs.renameSync(
        oldData.directory,
        newData.directory
    )

    return newData
}

module.exports = {
    normalizeProductFolder,
    getProductDirectory,
    ensureProductDirectory,
    saveProductImage,
    deleteProductImage,
    deleteProductDirectory,
    deleteProductFolderByImagePath,
    deleteProductFoldersFromProduct,
    moveProductDirectory
}