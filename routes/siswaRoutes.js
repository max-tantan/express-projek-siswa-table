const express = require("express");
const router = express.Router();
const siswaController = require("../controllers/siswaControllers");

router.get("/", siswaController.getAll);
router.post("/", siswaController.create);
router.delete("/:id", siswaController.remove);
router.put("/:id", siswaController.update);

module.exports = router;