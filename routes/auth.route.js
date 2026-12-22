import express from 'express'
const router = express.Router()
import session from "express-session"

import { signup, login, storeUser, loginUser, logout } from '../controller/authController.js'

import { isAuthenticated } from '../middleware/auth.middleware.js'


/// middlewares



/// routes

// Signup
router.get("/signup", signup);

router.post("/store-user", storeUser);

// Login
router.get("/login", login);

router.post("/login-user", loginUser);

// Protected dashboard
//router.get("/dashboard", isAuthenticated, dashboard);

// Logout
router.get("/logout", isAuthenticated, logout);

export default router