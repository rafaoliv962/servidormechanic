const express = require("express");
const cors = require("cors");
require("dotenv").config();

const clientRoutes = require("./routes/clientRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const stockRoutes = require("./routes/stockRoutes");
const serviceOrderRoutes = require("./routes/serviceOrderRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "API Oficina Mecânica funcionando 🚗",
  });
});

app.use("/clientes", clientRoutes);
app.use("/veiculos", vehicleRoutes);
app.use("/estoque", stockRoutes);
app.use("/ordens-servico", serviceOrderRoutes);

module.exports = app;