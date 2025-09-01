const mongoose = require("mongoose");
require("dotenv").config();

const productModel = require("../models/productModel");

async function run() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected. Fixing product URLs to https...");

    const cursor = productModel.find({ url: { $regex: /^http:\/\//i } }).cursor();
    let updated = 0;
    for (let doc = await cursor.next(); doc; doc = await cursor.next()) {
      if (typeof doc.url === "string" && doc.url.startsWith("http://")) {
        doc.url = doc.url.replace("http://", "https://");
        await doc.save();
        updated += 1;
      }
    }

    console.log(`Updated ${updated} product URLs.`);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
    console.log("Done.");
  }
}

if (require.main === module) {
  run();
}

module.exports = run;


