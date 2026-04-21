const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());

app.use(express.json());

const siswaRoutes = require("./routes/siswaRoutes");
app.use("/siswa", siswaRoutes);

app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});