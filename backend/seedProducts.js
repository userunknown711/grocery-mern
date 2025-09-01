const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

// Connect to database
mongoose.connect(process.env.MONGODB_URI);
console.log("Connected to database for seeding products...");

// Import models
const productModel = require("./models/productModel");
const categoryModel = require("./models/categoryModel");

// Sample categories
const categories = [
  {
    categoryName: "Fruits",
    categoryImage: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Vegetables",
    categoryImage: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Dairy",
    categoryImage: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Bakery",
    categoryImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Meat & Fish",
    categoryImage: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Beverages",
    categoryImage: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Snacks",
    categoryImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop"
  },
  {
    categoryName: "Grains & Cereals",
    categoryImage: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop"
  }
];

// Sample products with realistic data
const products = [
  // Fruits
  {
    name: "Fresh Apples",
    rate: 120,
    stocks: 50,
    category: "Fruits",
    kilogramOption: [0.5, 1, 2],
    public_id: "apple_1",
    url: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop"
  },
  {
    name: "Organic Bananas",
    rate: 80,
    stocks: 75,
    category: "Fruits",
    kilogramOption: [0.5, 1, 1.5],
    public_id: "banana_1",
    url: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop"
  },
  {
    name: "Sweet Oranges",
    rate: 100,
    stocks: 60,
    category: "Fruits",
    kilogramOption: [0.5, 1, 2],
    public_id: "orange_1",
    url: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=400&fit=crop"
  },
  {
    name: "Fresh Strawberries",
    rate: 200,
    stocks: 30,
    category: "Fruits",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "strawberry_1",
    url: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop"
  },
  {
    name: "Ripe Mangoes",
    rate: 150,
    stocks: 40,
    category: "Fruits",
    kilogramOption: [0.5, 1, 1.5],
    public_id: "mango_1",
    url: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=400&fit=crop"
  },

  // Vegetables
  {
    name: "Fresh Tomatoes",
    rate: 80,
    stocks: 45,
    category: "Vegetables",
    kilogramOption: [0.5, 1, 1.5],
    public_id: "tomato_1",
    url: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=400&fit=crop"
  },
  {
    name: "Organic Carrots",
    rate: 60,
    stocks: 55,
    category: "Vegetables",
    kilogramOption: [0.5, 1, 2],
    public_id: "carrot_1",
    url: "https://images.unsplash.com/photo-1447175008436-170170753d52?w=400&h=400&fit=crop"
  },
  {
    name: "Fresh Onions",
    rate: 40,
    stocks: 80,
    category: "Vegetables",
    kilogramOption: [0.5, 1, 2],
    public_id: "onion_1",
    url: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop"
  },
  {
    name: "Green Bell Peppers",
    rate: 90,
    stocks: 35,
    category: "Vegetables",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "bell_pepper_1",
    url: "https://images.unsplash.com/photo-1525607551316-5a9eeaad2e9f?w=400&h=400&fit=crop"
  },
  {
    name: "Fresh Spinach",
    rate: 70,
    stocks: 25,
    category: "Vegetables",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "spinach_1",
    url: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop"
  },

  // Dairy
  {
    name: "Fresh Milk",
    rate: 60,
    stocks: 100,
    category: "Dairy",
    kilogramOption: [0.5, 1],
    public_id: "milk_1",
    url: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },
  {
    name: "Organic Eggs",
    rate: 120,
    stocks: 60,
    category: "Dairy",
    kilogramOption: [6, 12, 24],
    public_id: "eggs_1",
    url: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop"
  },
  {
    name: "Greek Yogurt",
    rate: 90,
    stocks: 40,
    category: "Dairy",
    kilogramOption: [0.5, 1],
    public_id: "yogurt_1",
    url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop"
  },
  {
    name: "Cheddar Cheese",
    rate: 180,
    stocks: 30,
    category: "Dairy",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "cheese_1",
    url: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop"
  },
  {
    name: "Butter",
    rate: 140,
    stocks: 50,
    category: "Dairy",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "butter_1",
    url: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=400&fit=crop"
  },

  // Bakery
  {
    name: "Fresh Bread",
    rate: 50,
    stocks: 40,
    category: "Bakery",
    kilogramOption: [0.5, 1],
    public_id: "bread_1",
    url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop"
  },
  {
    name: "Croissants",
    rate: 80,
    stocks: 25,
    category: "Bakery",
    kilogramOption: [2, 4, 6],
    public_id: "croissant_1",
    url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop"
  },
  {
    name: "Chocolate Cake",
    rate: 300,
    stocks: 15,
    category: "Bakery",
    kilogramOption: [0.5, 1],
    public_id: "cake_1",
    url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop"
  },
  {
    name: "Muffins",
    rate: 60,
    stocks: 30,
    category: "Bakery",
    kilogramOption: [2, 4, 6],
    public_id: "muffin_1",
    url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"
  },

  // Meat & Fish
  {
    name: "Fresh Chicken",
    rate: 250,
    stocks: 35,
    category: "Meat & Fish",
    kilogramOption: [0.5, 1, 2],
    public_id: "chicken_1",
    url: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=400&fit=crop"
  },
  {
    name: "Salmon Fillet",
    rate: 400,
    stocks: 20,
    category: "Meat & Fish",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "salmon_1",
    url: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=400&fit=crop"
  },
  {
    name: "Ground Beef",
    rate: 300,
    stocks: 30,
    category: "Meat & Fish",
    kilogramOption: [0.5, 1, 2],
    public_id: "beef_1",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop"
  },

  // Beverages
  {
    name: "Orange Juice",
    rate: 120,
    stocks: 45,
    category: "Beverages",
    kilogramOption: [1, 2],
    public_id: "orange_juice_1",
    url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop"
  },
  {
    name: "Green Tea",
    rate: 80,
    stocks: 60,
    category: "Beverages",
    kilogramOption: [1, 2],
    public_id: "green_tea_1",
    url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"
  },
  {
    name: "Coffee Beans",
    rate: 200,
    stocks: 25,
    category: "Beverages",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "coffee_1",
    url: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=400&fit=crop"
  },

  // Snacks
  {
    name: "Mixed Nuts",
    rate: 180,
    stocks: 40,
    category: "Snacks",
    kilogramOption: [0.25, 0.5, 1],
    public_id: "nuts_1",
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=400&fit=crop"
  },
  {
    name: "Popcorn",
    rate: 60,
    stocks: 50,
    category: "Snacks",
    kilogramOption: [0.5, 1],
    public_id: "popcorn_1",
    url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop"
  },
  {
    name: "Dark Chocolate",
    rate: 150,
    stocks: 35,
    category: "Snacks",
    kilogramOption: [0.1, 0.25, 0.5],
    public_id: "chocolate_1",
    url: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop"
  },

  // Grains & Cereals
  {
    name: "Brown Rice",
    rate: 100,
    stocks: 70,
    category: "Grains & Cereals",
    kilogramOption: [0.5, 1, 2],
    public_id: "rice_1",
    url: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop"
  },
  {
    name: "Oatmeal",
    rate: 80,
    stocks: 45,
    category: "Grains & Cereals",
    kilogramOption: [0.5, 1],
    public_id: "oatmeal_1",
    url: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=400&h=400&fit=crop"
  },
  {
    name: "Whole Wheat Bread",
    rate: 70,
    stocks: 30,
    category: "Grains & Cereals",
    kilogramOption: [0.5, 1],
    public_id: "wheat_bread_1",
    url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop"
  }
];

async function seedProducts() {
  try {
    console.log("Starting product seeding...");

    // Ensure no legacy unique index exists on `id` which would block inserts
    try {
      const indexes = await productModel.collection.indexes();
      const legacyIdIndex = indexes.find((idx) => idx.name === "id_1" || (idx.key && idx.key.id === 1));
      if (legacyIdIndex) {
        await productModel.collection.dropIndex(legacyIdIndex.name);
        console.log("Dropped legacy index:", legacyIdIndex.name);
      }
    } catch (indexErr) {
      // Ignore index not found errors; log others for visibility
      if (!/index not found/i.test(indexErr.message)) {
        console.warn("Index check/drop warning:", indexErr.message);
      }
    }

    // Clear existing data
    await categoryModel.deleteMany({});
    await productModel.deleteMany({});
    console.log("Cleared existing data");

    // Create categories
    const createdCategories = await categoryModel.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories`);

    // Create a map of category names to IDs
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.categoryName] = cat._id;
    });

    // Update products with category IDs
    const productsWithCategories = products.map(product => ({
      ...product,
      category: categoryMap[product.category]
    }));

    // Create products
    const createdProducts = await productModel.insertMany(productsWithCategories);
    console.log(`Created ${createdProducts.length} products`);

    console.log("✅ Product seeding completed successfully!");
    console.log(`📊 Summary:`);
    console.log(`   - Categories: ${createdCategories.length}`);
    console.log(`   - Products: ${createdProducts.length}`);

  } catch (error) {
    console.error("❌ Error seeding products:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
}

// Run if this file is executed directly
if (require.main === module) {
  seedProducts();
}

module.exports = seedProducts;
