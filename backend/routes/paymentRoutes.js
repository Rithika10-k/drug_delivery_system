const express = require("express");

const Payment = require("../../models/Payment");
const Order = require("../../models/Order");

const router = express.Router();

router.post("/payment", async(req,res)=>{

const {id,payment_method} = req.body;

const order = await Order.findById(id);

const payment = new Payment({

order_id:id,

hospital_id:order.hospital_id,

manufacturer_id:order.manufacturer_id,

amount:order.amount,

payment_method

});

await payment.save();

await Order.findByIdAndUpdate(id,{
payment_method,
payment_status:"Paid"
});

res.json({
message:"Payment Success"
});

});

module.exports = router;