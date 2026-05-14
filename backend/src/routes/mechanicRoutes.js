const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Rotas de mecânicos funcionando",
  });
});

module.exports = router;