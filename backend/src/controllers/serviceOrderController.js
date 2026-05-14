const prisma = require("../config/database");

const createServiceOrder = async (req, res) => {
  try {
    const {
      vehicleId,
      mechanicId,
      servicePerformed,
      futureRepair,
      customerAlert,
      totalPrice,
    } = req.body;

    const order = await prisma.serviceOrder.create({
      data: {
        vehicleId,
        mechanicId,
        servicePerformed,
        futureRepair,
        customerAlert,
        totalPrice,
      },
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getServiceOrders = async (req, res) => {
  try {
    const orders = await prisma.serviceOrder.findMany({
      include: {
        vehicle: true,
        mechanic: true,
      },
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createServiceOrder,
  getServiceOrders,
};