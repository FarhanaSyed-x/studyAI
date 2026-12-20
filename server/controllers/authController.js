const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { randomUUID } = require("crypto");

const {
    findUserByEmail,
    addUser
} = require("../data/userStore");

const generateToken = (id) => {
    return jwt.sign(
        { sub: id },
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: "1d"
        }
    );
};

const publicUser = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email
});

// REGISTER
const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body || {};

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            });
        }

        if (
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters and at most 72 UTF-8 bytes"
            });
        }

        const existingUser = findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = {
            id: randomUUID(),
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        };

        addUser(user);

        res.status(201).json({
            success: true,
            message: "Registration successful",
            token: generateToken(user.id),
            user: publicUser(user)
        });

    } catch (error) {
        next(error);
    }
};

// LOGIN
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = findUserByEmail(
            email.trim().toLowerCase()
        );

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: generateToken(user.id),
            user: publicUser(user)
        });

    } catch (error) {
        next(error);
    }
};

// GET CURRENT USER
const getMe = (req, res) => {
    res.status(200).json({
        success: true,
        user: publicUser(req.user)
    });
};

module.exports = {
    register,
    login,
    getMe
};