const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// ---------------- USERS (in-memory) ----------------
let users = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@example.com",
    password: "123456", // in real apps, passwords must be hashed!
  },
];

// ---------------- PRODUCTS (more items, brands, images) ----------------
let products = [
  // Fruits & Vegetables
  {
    _id: "1",
    name: "Fresh Apples (1kg)",
    price: 120,
    category: "Fruits & Vegetables",
    brand: "Nature Basket",
    imageUrl:
      "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg",
  },
  {
    _id: "2",
    name: "Bananas (1 dozen)",
    price: 60,
    category: "Fruits & Vegetables",
    brand: "Green Farm",
    imageUrl:
      "https://images.pexels.com/photos/3820832/pexels-photo-3820832.jpeg",
  },
  {
    _id: "3",
    name: "Tomatoes (1kg)",
    price: 40,
    category: "Fruits & Vegetables",
    brand: "Farm Fresh",
    imageUrl:
      "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg",
  },
  {
    _id: "4",
    name: "Potatoes (1kg)",
    price: 35,
    category: "Fruits & Vegetables",
    brand: "Daily Mart",
    imageUrl:
      "https://images.pexels.com/photos/4110470/pexels-photo-4110470.jpeg",
  },

  // Dairy & Bakery
  {
    _id: "5",
    name: "Toned Milk (1L)",
    price: 55,
    category: "Dairy & Bakery",
    brand: "Amul",
    imageUrl:
      "https://images.pexels.com/photos/3738096/pexels-photo-3738096.jpeg",
  },
  {
    _id: "6",
    name: "Cheddar Cheese (200g)",
    price: 130,
    category: "Dairy & Bakery",
    brand: "Britannia",
    imageUrl:
      "https://images.pexels.com/photos/4109993/pexels-photo-4109993.jpeg",
  },
  {
    _id: "7",
    name: "Whole Wheat Bread",
    price: 45,
    category: "Dairy & Bakery",
    brand: "Modern",
    imageUrl:
      "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg",
  },
  {
    _id: "8",
    name: "Butter (100g)",
    price: 60,
    category: "Dairy & Bakery",
    brand: "Amul",
    imageUrl:
      "https://images.pexels.com/photos/5778898/pexels-photo-5778898.jpeg",
  },

  // Snacks & Beverages
  {
    _id: "9",
    name: "Salted Potato Chips (L)",
    price: 90,
    category: "Snacks & Beverages",
    brand: "Lays",
    imageUrl:
      "https://images.pexels.com/photos/4109238/pexels-photo-4109238.jpeg",
  },
  {
    _id: "10",
    name: "Cola Soft Drink (1.25L)",
    price: 85,
    category: "Snacks & Beverages",
    brand: "Coke",
    imageUrl:
      "https://images.pexels.com/photos/161440/cola-coca-cola-drink-soda-161440.jpeg",
  },
  {
    _id: "11",
    name: "Premium Tea Powder (250g)",
    price: 110,
    category: "Snacks & Beverages",
    brand: "Taj Mahal",
    imageUrl:
      "https://images.pexels.com/photos/1407857/pexels-photo-1407857.jpeg",
  },
  {
    _id: "12",
    name: "Instant Coffee (100g)",
    price: 210,
    category: "Snacks & Beverages",
    brand: "Nescafe",
    imageUrl:
      "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg",
  },

  // Groceries & Staples
  {
    _id: "13",
    name: "Basmati Rice (5kg)",
    price: 550,
    category: "Groceries & Staples",
    brand: "India Gate",
    imageUrl:
      "https://images.pexels.com/photos/4109729/pexels-photo-4109729.jpeg",
  },
  {
    _id: "14",
    name: "Wheat Flour (5kg)",
    price: 280,
    category: "Groceries & Staples",
    brand: "Aashirvaad",
    imageUrl:
      "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg",
  },
  {
    _id: "15",
    name: "Sunflower Oil (1L)",
    price: 165,
    category: "Groceries & Staples",
    brand: "Fortune",
    imageUrl:
      "https://images.pexels.com/photos/3736397/pexels-photo-3736397.jpeg",
  },
  {
    _id: "16",
    name: "Sugar (1kg)",
    price: 50,
    category: "Groceries & Staples",
    brand: "Daily Mart",
    imageUrl:
      "https://images.pexels.com/photos/4927165/pexels-photo-4927165.jpeg",
  },

  // Beauty & Personal Care
  {
    _id: "17",
    name: "Gentle Face Wash",
    price: 180,
    category: "Beauty & Personal Care",
    brand: "Himalaya",
    imageUrl:
      "https://images.pexels.com/photos/3738364/pexels-photo-3738364.jpeg",
  },
  {
    _id: "18",
    name: "Hydrating Moisturizer",
    price: 250,
    category: "Beauty & Personal Care",
    brand: "Ponds",
    imageUrl:
      "https://images.pexels.com/photos/3738366/pexels-photo-3738366.jpeg",
  },
  {
    _id: "19",
    name: "Anti-dandruff Shampoo (650ml)",
    price: 380,
    category: "Beauty & Personal Care",
    brand: "Head & Shoulders",
    imageUrl:
      "https://images.pexels.com/photos/3738341/pexels-photo-3738341.jpeg",
  },
  {
    _id: "20",
    name: "Hair Conditioner (250ml)",
    price: 260,
    category: "Beauty & Personal Care",
    brand: "L'Oreal",
    imageUrl:
      "https://images.pexels.com/photos/3738343/pexels-photo-3738343.jpeg",
  },
  {
    _id: "21",
    name: "Lip Balm Strawberry",
    price: 90,
    category: "Beauty & Personal Care",
    brand: "Maybelline",
    imageUrl:
      "https://images.pexels.com/photos/3738355/pexels-photo-3738355.jpeg",
  },
  {
    _id: "22",
    name: "Sunscreen SPF 50",
    price: 410,
    category: "Beauty & Personal Care",
    brand: "Neutrogena",
    imageUrl:
      "https://images.pexels.com/photos/3738345/pexels-photo-3738345.jpeg",
  },

  // Home & Cleaning
  {
    _id: "23",
    name: "Detergent Powder (1kg)",
    price: 130,
    category: "Home & Cleaning",
    brand: "Surf Excel",
    imageUrl:
      "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg",
  },
  {
    _id: "24",
    name: "Dishwashing Liquid (500ml)",
    price: 90,
    category: "Home & Cleaning",
    brand: "Vim",
    imageUrl:
      "https://images.pexels.com/photos/4107271/pexels-photo-4107271.jpeg",
  },
  {
    _id: "25",
    name: "Floor Cleaner (1L)",
    price: 140,
    category: "Home & Cleaning",
    brand: "Lizol",
    imageUrl:
      "https://images.pexels.com/photos/3965550/pexels-photo-3965550.jpeg",
  },
];

// ---------------- ORDERS ----------------
let orders = [];
let nextOrderId = 1;

// ---------------- ROUTES ----------------

// Test route
app.get("/", (req, res) => {
  res.send("Supermarket API is running");
});

// ------ Auth: Sign Up ------
app.post("/api/auth/signup", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ error: "Name, email and password are required" });
  }

  const existing = users.find((u) => u.email === email);
  if (existing) {
    return res.status(400).json({ error: "Email already registered" });
  }

  const newUser = {
    id: String(users.length + 1),
    name,
    email,
    password,
  };
  users.push(newUser);

  res.json({
    message: "User registered successfully",
    user: { id: newUser.id, name: newUser.name, email: newUser.email },
  });
});

// ------ Auth: Login ------
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  res.json({
    message: "Login successful",
    user: { id: user.id, name: user.name, email: user.email },
  });
});

// ------ Get all products ------
app.get("/api/products", (req, res) => {
  res.json(products);
});

// ------ Place an order ------
app.post("/api/orders", (req, res) => {
  const { items, user, address, paymentMode } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Items are required" });
  }

  if (!user || !user.name || !user.email) {
    return res.status(400).json({ error: "User details are required" });
  }

  if (!address || !address.trim()) {
    return res.status(400).json({ error: "Address is required" });
  }

  if (!paymentMode) {
    return res.status(400).json({ error: "Payment mode is required" });
  }

  const orderId = String(nextOrderId++);
  const totalAmount = items.reduce((sum, item) => {
    const prod = products.find((p) => p._id === item.productId);
    return sum + (prod ? prod.price * item.quantity : 0);
  }, 0);

  const order = {
    orderId,
    items,
    user,
    address,
    paymentMode,
    totalAmount,
    status: "Order Placed",
    createdAt: new Date(),
  };

  orders.push(order);
  console.log("New Order:", order);

  res.json({ message: "Order received", orderId });
});

// ------ Get orders (optionally filter by email) ------
app.get("/api/orders", (req, res) => {
  const { email } = req.query;
  if (email) {
    const userOrders = orders.filter((o) => o.user.email === email);
    return res.json(userOrders);
  }
  // admin / debug: all orders
  res.json(orders);
});

// ---------------- START SERVER ----------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
