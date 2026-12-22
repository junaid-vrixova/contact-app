import express from "express"
const router = express.Router()
import contact from "../models/contact.models.js"
import User from "../models/contact.models.js"
import { isAuthenticated } from "../middleware/auth.middleware.js"
import {home, showContact, editContact, updateContact, addContact, storeContact, deleteContact} from "../controller/contact.controller.js"
//const { body, validationResult } = require('express-validator')
import { body } from 'express-validator'
import multer from "multer"
import path from "path"
import session from "express-session"
// middlewares
router.use( session( {
    secret: 'secretPassword',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24
    }
}))

router.use((req, res, next) => {
    res.locals.userInfo = null;
    next();
});

router.use((req, res, next) => {
    res.locals.session = req.session;
    next();
});


const rules = [
    body('first_name')
        .notEmpty()
        .withMessage('Name is required')
        .trim()
        .isAlpha().withMessage('Only letters')
        .custom( value => {
            if(value == 'admin'){
                throw new Error('"Admin" is not allowed in first name')
            }
            return true
        }),
    body('email')
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .normalizeEmail()
        .withMessage('Enter a valid email')
    // body('password')
    //     .notEmpty()
    //     .withMessage('Password is required')
    //     .isLength({ min: 6 })
    //     .withMessage('Password must be at least 6 characters')
    ]

    const storage = multer.diskStorage({
        destination: function(req, file, cb){
            cb(null, './user-files')
        },
        filename: function(req, file, cb){
            const UniqueName = Date.now() + path.extname(file.originalname)
            cb(null, UniqueName)
        }
    })

    const limits = {
        fileSize: 1024 * 1024 * 5
    }

    const upload = multer({
        storage: storage,
        limits: limits
    })

    //routes
router.get('/', isAuthenticated, home)
router.get('/show-contact/:id', isAuthenticated, showContact)
router.get('/edit-contact/:id', isAuthenticated, editContact)
router.post('/update-contact/:id', isAuthenticated, updateContact)
router.get('/add-contact', isAuthenticated, addContact)

router.post('/store-contact', isAuthenticated, upload.single('profile_image'), rules, storeContact)
router.get('/delete-contact/:id', isAuthenticated, deleteContact)


export default router