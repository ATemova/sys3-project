const express = require("express")
const multer = require("multer")
const DB = require("../db/dbConn.js")

const novice = express.Router()
const upload_dest = multer({ dest: "uploads/" })

const slugify = (text) =>
    text.toString().toLowerCase().trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")

novice.get("/", async (req, res) => {
    try {
        res.json(await DB.allNovice())
    } catch (err) {
        console.error(err)
        res.sendStatus(500)
    }
})

novice.get("/:id", async (req, res) => {
    try {
        res.json(await DB.oneNovica(req.params.id))
    } catch (err) {
        console.error(err)
        res.sendStatus(500)
    }
})

novice.post("/", upload_dest.single("file"), async (req, res) => {
    if (!req.session.logged_in) {
        return res.status(401).json({ success: false, msg: "Can not add news. You need to log-in!" })
    }
    try {
        const { title, text } = req.body
        if (!title || !text) {
            return res.status(400).json({ success: false, msg: "Input item missing" })
        }
        const slug = req.body.slug || slugify(title)
        const file = req.file ? req.file.filename : ""
        await DB.creteNovica(title, slug, text, file)
        res.json({ success: true, msg: "News item added" })
    } catch (err) {
        console.error(err)
        res.status(500).json({ success: false, msg: "Server error" })
    }
})

module.exports = novice
