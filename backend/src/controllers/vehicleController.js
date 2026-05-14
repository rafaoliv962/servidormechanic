const prisma = require("../config/database");

const createVehicle = async (req, res) => {
  try {
    const {
      plate,
      brand,
      model,
      year,
      clientId,
    } = req.body;

    const vehicle = await prisma.vehicle.create({
      data: {
        plate,
        brand,
        model,
        year,
        clientId,
      },
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getVehicles = async (req, res) => {
  try {
    const vehicles = await prisma.vehicle.findMany({
      include: {
        client: true,
      },
    });

    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createVehicle,
  getVehicles,
};