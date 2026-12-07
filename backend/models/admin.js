const db = require('../config/database')

async function findAdminByEmail(email) {
    const [rows] = await db.query(
        'SELECT id, name, email, password FROM admins WHERE email = ? LIMIT 1',
        [email]
    )

    return rows[0] || null
}

module.exports = {
    findAdminByEmail
}