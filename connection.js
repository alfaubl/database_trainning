const mysql = require('mysql')

const db = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "datatrainningriski",
port: "3306"
})

db.connect((err) => {
  if (err) {
    console.log("Koneksi GAGAL ", err)
  } else {
    console.log("Koneksi database BERHASIL ")
  }
})

module.exports = db; 
