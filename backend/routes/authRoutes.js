const express = require('express')

const {
    login,
    logout,
    getCurrentAdmin
} = require('../controllers/authController')

const loginRateLimiter = require('../middleware/loginRateLimiter')

const router = express.Router()

router.post('/login', loginRateLimiter, login)
router.post('/logout', logout)
router.get('/me', getCurrentAdmin)

module.exports = router