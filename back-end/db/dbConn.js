const mysql = require("mysql2")

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10
})

const query = (sql, params = []) =>
    new Promise((resolve, reject) => {
        pool.query(sql, params, (err, res) => (err ? reject(err) : resolve(res)))
    })

const dataPool = {}

dataPool.allNovice = () => query("SELECT * FROM news")

dataPool.oneNovica = (id) => query("SELECT * FROM news WHERE id = ?", [id])

dataPool.creteNovica = (title, slug, text, file) =>
    query("INSERT INTO news (title, slug, text, file) VALUES (?, ?, ?, ?)", [title, slug, text, file])

dataPool.AuthUser = (username) =>
    query("SELECT * FROM user_login WHERE user_name = ?", [username])

dataPool.AddUser = (username, email, passwordHash) =>
    query("INSERT INTO user_login (user_name, user_email, user_password) VALUES (?, ?, ?)", [username, email, passwordHash])

dataPool.allBooks = () => query("SELECT id, title FROM books ORDER BY title")

dataPool.allReviews = () =>
    query(`SELECT r.id, r.book_id, b.title, r.comment, r.rating, r.user_name AS user, r.created_at
           FROM reviews r JOIN books b ON b.id = r.book_id
           ORDER BY r.created_at DESC`)

dataPool.oneReview = (id) => query("SELECT * FROM reviews WHERE id = ?", [id])

dataPool.addReview = (bookId, userName, comment, rating) =>
    query("INSERT INTO reviews (book_id, user_name, comment, rating) VALUES (?, ?, ?, ?)", [bookId, userName, comment, rating])

dataPool.updateReview = (id, bookId, comment, rating) =>
    query("UPDATE reviews SET book_id = ?, comment = ?, rating = ? WHERE id = ?", [bookId, comment, rating, id])

dataPool.deleteReview = (id) => query("DELETE FROM reviews WHERE id = ?", [id])

module.exports = dataPool
