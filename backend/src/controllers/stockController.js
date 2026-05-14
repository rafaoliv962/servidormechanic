const prisma = require("../config/database");

const createStock = async (req, res) => {
  try {
    const { name, quantity, price } = req.body;

    const stock = await prisma.stock.create({
      data: {
        name,
        quantity,
        price,
      },
    });

    res.status(201).json(stock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getStock = async (req, res) => {
  try {
    const stock = await prisma.stock.findMany();

    res.json(stock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createStock,
  getStock,
};