const Service = require("../models/service");

// GET ALL SERVICES
const getServices = async (req, res) => {
  try {
    const services = await Service.findAll();
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE SERVICE (for testing/admin)
const createService = async (req, res) => {
  const { name, description, price, duration, category } = req.body;

  if (!name || !price || !duration || !category) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    const service = await Service.create({
      name,
      description,
      price,
      duration,
      category,
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

const seedServices = async (req, res) => {
  try {
    const services = [
      {
        name: "Women's Haircut",
        description: "Any type of haircut for any hair length.",
        price: 1200,
        duration: "1 hour",
        category: "Featured",
      },
      {
        name: "Men's Haircut",
        description: "Clean and stylish haircut.",
        price: 800,
        duration: "45 mins",
        category: "Featured",
      },
      {
        name: "Layer Cut",
        price: 1500,
        duration: "1 hour",
        category: "Haircut",
      },
      {
        name: "Trim",
        price: 500,
        duration: "30 mins",
        category: "Haircut",
      },
      {
        name: "Classic Pedicure",
        price: 1000,
        duration: "45 mins",
        category: "Pedicure & Manicure",
      },
      {
        name: "Manicure",
        price: 700,
        duration: "30 mins",
        category: "Pedicure & Manicure",
      },
      {
        name: "Full Body Massage",
        price: 2500,
        duration: "1.5 hours",
        category: "Massages",
      },
      {
        name: "Head Massage",
        price: 600,
        duration: "30 mins",
        category: "Massages",
      },
    ];

    await Service.bulkCreate(services);

    res.json({ message: "Services seeded successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Seeding failed" });
  }
};

module.exports = {
  getServices,
  createService,
  seedServices,
};
