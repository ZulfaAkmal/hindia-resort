const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const session = require('express-session')
const MySQLStore = require('express-mysql-session')(session)
const path = require('path')
const db = require('./config/database')
const authRoutes = require('./routes/authRoutes')
const adminRoutes = require('./routes/adminRoutes')
const produkRoutes = require('./routes/users/produkRoutes')

const app = express()
const PORT = 3000
const isProduction = process.env.NODE_ENV === 'production'

if (isProduction) {
    app.set('trust proxy', 1)
}

app.use(helmet())

const sessionStore = new MySQLStore({}, db)

app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true
    })
)

app.use(express.json())

app.use(
    session({
        name: 'hindia.sid',
        secret: process.env.SESSION_SECRET,
        store: sessionStore,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: isProduction,
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 8
        }
    })
)

app.use(
    '/uploads',
    (req, res, next) => {
        res.setHeader(
            'Cross-Origin-Resource-Policy',
            'cross-origin'
        )

        next()
    },
    express.static(
        path.join(__dirname, 'public/uploads')
    )
)

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api', produkRoutes)

app.get('/', (req, res) => {
    res.json({
        message: 'Hindia Resort API is running'
    })
})

app.get('/api/db-test', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 AS connected')

        res.json({
            success: true,
            message: 'Database connected',
            data: rows
        })
    } catch (error) {
        console.error(error)

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        })
    }
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})