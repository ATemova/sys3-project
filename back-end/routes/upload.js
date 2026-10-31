const express = require("express")
const multer = require("multer")

const upload = express.Router()
const upload_dest = multer({ dest: "uploads/" })

upload.post("/", upload_dest.single("file"), (req, res) => {
    if (!req.file) {
        return res.json({ status: { success: false, msg: "Could not upload" } })
    }
    res.json({ status: { success: true, msg: "File uploaded", file: req.file.filename } })
})

module.exports = upload
