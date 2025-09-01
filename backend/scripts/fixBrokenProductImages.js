const mongoose = require("mongoose");
require("dotenv").config();

const productModel = require("../models/productModel");

const replacements = [
  { name: "Organic Carrots", url: "https://source.unsplash.com/400x400/?carrots" },
  { name: "Green Bell Peppers", url: "https://source.unsplash.com/400x400/?bell-pepper" },
  { name: "Mixed Nuts", url: "https://source.unsplash.com/400x400/?nuts" },
  { name: "Popcorn", url: "https://source.unsplash.com/400x400/?popcorn" },
];

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected. Fixing broken product images...");

    let updated = 0;
    for (const { name, url } of replacements) {
      const doc = await productModel.findOne({ name });
      if (doc) {
        doc.url = url;
        await doc.save();
        updated += 1;
        console.log(`Updated image for: ${name}`);
      } else {
        console.log(`Product not found: ${name}`);
      }
    }

    console.log(`Done. Updated ${updated} products.`);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
  }
}

if (require.main === module) {
  run();
}

module.exports = run;


