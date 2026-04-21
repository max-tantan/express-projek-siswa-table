let siswa = require("../data/siswaData");

// GET
const db = require("../config/db");

exports.getAll = (req, res) => {
  db.query("SELECT * FROM siswa", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// POST
exports.create = (req, res) => {
  console.log("BODY:", req.body);
  const { nama, kelas } = req.body;

  const sql = "INSERT INTO siswa (nama, kelas) VALUES (?, ?)";
  
  db.query(sql, [nama, kelas], (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      id: result.insertId,
      nama,
      kelas
    });
  });
};

//delete
exports.remove = (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM siswa WHERE id=?";
  
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Siswa berhasil dihapus" });
  });
};

    //PUT (update siswa)
exports.update = (req, res) => {
  const id = req.params.id;
  const { nama, kelas } = req.body;

  const sql = "UPDATE siswa SET nama=?, kelas=? WHERE id=?";
  
  db.query(sql, [nama, kelas, id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Siswa berhasil diupdate" });
  });
};
