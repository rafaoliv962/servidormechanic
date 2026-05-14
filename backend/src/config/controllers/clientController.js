const prisma = require("../config/database");

const createClient = async (req, res) => {
  try {
    const { name, phone } = req.body;

    const client = await prisma.client.create({
      data: {
        name,
        phone,
      },
    });

    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getClients = async (req, res) => {
  try {
    const clients = await prisma.client.findMany({
      include: {
        vehicles: true,
      },
    });

    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createClient,
  getClients,
};