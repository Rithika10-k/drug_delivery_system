const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  manufacturer_id: String,
  manufacturer_name: String,
  medicine_name: String,
  quantity: Number,
  price: Number
});

module.exports = mongoose.model("Medicine", medicineSchema);