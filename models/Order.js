const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  hospital_id: String,
  hospital_name: String,
  manufacturer_id: String,
  medicine_name: String,
  quantity: Number,
  amount: Number,
  payment_method: String,
  payment_status: {
    type: String,
    default: "Pending"
  },
  status: {
    type: String,
    default: "Pending"
  },
  received: {
    type: String,
    default: "No"
  },
  blockchain_hash: {
    type: String,
    default: "Not Generated"
  }
});

module.exports = mongoose.model("Order", orderSchema);