const bcrypt = require('bcrypt')
const { findAdminByEmail } = require('../models/admin')

async function login(req, res) {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email dan password wajib diisi'
            })
        }

        const admin = await findAdminByEmail(email)

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah'
            })
        }

        const passwordMatch = await bcrypt.compare(
            password,
            admin.password
        )

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Email atau password salah'
            })
        }

        await new Promise((resolve, reject) => {
            req.session.regenerate((error) => {
                if (error) {
                    reject(error)
                    return
                }

                req.session.admin = {
                    id: admin.id,
                    name: admin.name,
                    email: admin.email
                }

                resolve()
            })
        })

        return res.json({
            success: true,
            message: 'Login berhasil',
            data: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }
        })
    } catch (error) {
        console.error(error)

        return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server'
        })
    }
}

function logout(req, res) {
    req.session.destroy((error) => {
        if (error) {
            console.error(error)

            return res.status(500).json({
                success: false,
                message: 'Logout gagal'
            })
        }

        res.clearCookie('hindia.sid')

        return res.json({
            success: true,
            message: 'Logout berhasil'
        })
    })
}

function getCurrentAdmin(req, res) {
    if (!req.session.admin) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized'
        })
    }

    return res.json({
        success: true,
        message: 'Admin session valid',
        data: req.session.admin
    })
}

module.exports = {
    login,
    logout,
    getCurrentAdmin
}