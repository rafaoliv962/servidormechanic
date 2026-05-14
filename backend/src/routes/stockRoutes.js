const express = require("express");
const router = express.Router();

const {
  createStock,
  getStock,
} = require("../controllers/stockController");

router.post("/", createStock);
router.get("/", getStock);

module.exports = router;