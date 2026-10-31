const path = require("path")
require("dotenv").config()

const express = require("express")
const session = require("express-session")
const cors = require("cors")
const cookieParser = require("cookie-parser")

const novice = require("./routes/novice")
const users = require("./routes/users")
const upload = require("./routes/upload")
const reviews = require("./routes/reviews")

const app = express()
const port = process.env.PORT || 5000
const corsOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000")
    .split(",")
    .map((o) => o.trim())

app.use(cookieParser())
app.use(session({
    secret: process.env.SESSION_SECRET || "change-me",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, secure: false, sameSite: "lax" }
}))
app.use(cors({
    methods: ["GET", "POST", "DELETE"],
    credentials: true,
    origin: corsOrigins
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/novice", novice)
app.use("/users", users)
app.use("/uploadFile", upload)
app.use("/reviews", reviews)

app.get("/session", (req, res) => {
    res.json({
        logged_in: Boolean(req.session.logged_in),
        user: req.session.user || null
    })
})

app.post("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ status: { success: false, msg: "Logout failed" } })
        }
        res.clearCookie("connect.sid")
        res.json({ status: { success: true, msg: "Logged out" } })
    })
})

app.use(express.static(path.join(__dirname, "build")))
app.use(express.static(path.join(__dirname, "uploads")))

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "build", "index.html"))
})

app.listen(port, () => console.log(`BookFlow API listening on port ${port}`))
