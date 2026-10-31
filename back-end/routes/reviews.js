const express = require("express")
const DB = require("../db/dbConn.js")

const reviews = express.Router()

const requireLogin = (req, res, next) => {
    if (!req.session.logged_in) {
        return res.status(401).json({ success: false, msg: "You need to log in first" })
    }
    next()
}

reviews.get("/all-books", async (req, res) => {
    try {
        res.json({ books: await DB.allBooks() })
    } catch (err) {
        console.error(err)
        res.status(500).json({ books: [] })
    }
})

reviews.get("/", async (req, res) => {
    try {
        res.json({ reviews: await DB.allReviews() })
    } catch (err) {
        console.error(err)
        res.status(500).json({ reviews: [] })
    }
})

reviews.post("/", requireLogin, async (req, res) => {
    try {
        const bookId = Number(req.body.boktorateid)
        const rating = Number(req.body.rating)
        const comment = (req.body.comment || "").trim()
        const reviewId = req.body.currentCommentId
        const userName = req.session.user.user_name

        if (!bookId || !comment || !(rating >= 1 && rating <= 5)) {
            return res.status(400).json({ success: false, msg: "Pick a book, write a comment and give 1-5 stars" })
        }

        if (reviewId) {
            const rows = await DB.oneReview(reviewId)
            if (rows.length === 0) {
                return res.status(404).json({ success: false, msg: "Review not found" })
            }
            if (rows[0].user_name !== userName) {
                return res.status(403).json({ success: false, msg: "You can only edit your own reviews" })
            }
            await DB.updateReview(reviewId, bookId, comment, rating)
            return res.json({ success: true, msg: "Review updated" })
        }

        await DB.addReview(bookId, userName, comment, rating)
        res.json({ success: true, msg: "Review saved" })
    } catch (err) {
        console.error(err)
        res.status(500).json({ success: false, msg: "Server error" })
    }
})

reviews.delete("/:id", requireLogin, async (req, res) => {
    try {
        const rows = await DB.oneReview(req.params.id)
        if (rows.length === 0) {
            return res.status(404).json({ success: false, msg: "Review not found" })
        }
        if (rows[0].user_name !== req.session.user.user_name) {
            return res.status(403).json({ success: false, msg: "You can only delete your own reviews" })
        }
        await DB.deleteReview(req.params.id)
        res.json({ success: true, msg: "Review deleted" })
    } catch (err) {
        console.error(err)
        res.status(500).json({ success: false, msg: "Server error" })
    }
})

module.exports = reviews
