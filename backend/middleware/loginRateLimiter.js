const { rateLimit } = require('express-rate-limit')

const loginRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        success: false,
        message: 'Terlalu banyak percobaan login. Silakan coba lagi nanti.'
    }
})

module.exports = loginRateLimiter