const express = require("express")
const bcrypt = require("bcryptjs")
const DB = require("../db/dbConn.js")

const users = express.Router()

const publicUser = (row) => ({
    id: row.id,
    user_name: row.user_name,
    user_email: row.user_email
})

users.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body
        if (!username || !password) {
            return res.json({ user: null, status: { success: false, msg: "Input element missing" } })
        }
        const rows = await DB.AuthUser(username)
        const valid = rows.length > 0 && await bcrypt.compare(password, rows[0].user_password)
        if (!valid) {
            return res.json({ user: null, status: { success: false, msg: "Username or password incorrect" } })
        }
        const user = publicUser(rows[0])
        req.session.user = user
        req.session.logged_in = true
        res.json({ user, status: { success: true, msg: "Logged in" } })
    } catch (err) {
        console.error(err)
        res.status(500).json({ user: null, status: { success: false, msg: "Server error" } })
    }
})

users.get("/session", (req, res) => {
    res.json({
        logged_in: Boolean(req.session.logged_in),
        user: req.session.user || null
    })
})

users.post("/register", async (req, res) => {
    try {
        const { username, password, email } = req.body
        if (!username || !password || !email) {
            return res.json({ status: { success: false, msg: "Input element missing" } })
        }
        const existing = await DB.AuthUser(username)
        if (existing.length > 0) {
            return res.json({ status: { success: false, msg: "Username already taken" } })
        }
        const hash = await bcrypt.hash(password, 10)
        await DB.AddUser(username, email, hash)
        res.json({ status: { success: true, msg: "New user created" } })
    } catch (err) {
        console.error(err)
        res.status(500).json({ status: { success: false, msg: "Server error" } })
    }
})

module.exports = users
