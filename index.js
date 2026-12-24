//const express = require("express")
import express from "express"
import session from "express-session";
import flash from 'connect-flash';
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import ContactRoutes from "./routes/contact.route.js"
import ApiRoutes from "./routes/contactApi.route.js"
import AuthRoutes from "./routes/auth.route.js"
import postgresRoute from "./routes/userApi.route.js"
import { userName } from './app.js'



// database connection
import { connectDB } from "./config/database.js"
connectDB()


const app = express()

const PORT = process.env.PORT

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL
    }),

    cookie: {
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// Flash middleware
app.use(flash());

// Make flash messages available in all EJS views
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.info = req.flash('info');
    res.locals.warning = req.flash('warning');

    next();
});

// Make userInfo available in all EJS templates
app.use((req, res, next) => {
    res.locals.userInfo = null;
    next();
});




//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}))




app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use('/user-files', express.static('user-files'));
app.use('/dashboard', ContactRoutes)
app.use('/api/', ApiRoutes)
app.use('/auth/', AuthRoutes)
app.use('/postgres', postgresRoute)

app.listen(PORT, ()=> {
    console.log(`server start on ${PORT}`)
})