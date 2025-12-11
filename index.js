const express = require("express")
const app = express()
const port = 3000
const db = require("./connection")
const response = require("./response")

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/mahasiswa", (req, res) => {
    const sql = "SELECT * FROM mahasiswa"
    db.query(sql, (err, fields) => {
        res.json(fields)
        response(200, "data", "message", res)
    })
})
app.get("/mahasiswa/:npm/:NPM", (req, res) => {
    const NPM = req.params.NPM
    response(200, `mahasiswa post by NPM ${NPM}`, res)
})

app.post("/mahasiswa", (req, res) => {
    response(200, "POST mahasiswa", res)
})


app.put("/mahasiswa", (req, res) => {
    response(200, "PUT mahasiswa", res)
})


app.delete("/mahasiswa", (req, res) => {
    response(200, "DELETE Mahasiswa", res)
})

app.listen(port, () => {
    console.log("Server berjalan " + port)
})
