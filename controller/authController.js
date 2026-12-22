import mongoose from "mongoose"
import Users from "../models/users.model.js"
import bcrypt from "bcrypt"

export const signup = (req, res) =>{
     res.render('signup', {message: req.query.message})
}

export const login = (req, res) =>{
     res.render('login', {message: req.query.message, isAuthenticated: null})
}

// Store user
export const storeUser = async (req, res) => {
    try {
        const { user_name, email, password } = req.body;

        // Validation
        if (!user_name || !email || !password) {
            return res.redirect(
                "/auth/signup?message=All fields are required"
            );
        }

        // Check existing user
        const existingUser = await Users.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.redirect(
                "/auth/signup?message=Email already registered"
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        await Users.create({
            name: user_name,
            email: email.toLowerCase().trim(),
            password: hashedPassword
        });

        return res.redirect(
            "/auth/login?message=Account created successfully"
        );

    } catch (error) {
        console.error(error);

        res.status(500).render("500", {
            message: "Something went wrong"
        });
    }
}


// Login user
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.redirect(
                "/auth/login?message=All fields are required"
            );
        }

        // Find user
        const user = await Users.findOne({
            email: email.toLowerCase().trim()
        });

        if (!user) {
            return res.redirect(
                "/auth/login?message=Invalid email or password"
            );
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.redirect(
                "/auth/login?message=Invalid email or password"
            );
        }

        // Create session
        req.session.userId = user._id;

        return res.redirect("/dashboard");

    } catch (error) {
        console.error(error);

        res.status(500).send("Internal Server Error");
    }
}


// Logout
export const logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send("Logout failed");
        }

        res.clearCookie("connect.sid");
        res.redirect("/auth/login?message=Logout successful");
    });
};