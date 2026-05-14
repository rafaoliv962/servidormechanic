const express = require("express");
const router = express.Router();

const {
  createServiceOrder,
  getServiceOrders,
} = require("../controllers/serviceOrderController");

router.post("/", createServiceOrder);
router.get("/", getServiceOrders);

module.exports = router;