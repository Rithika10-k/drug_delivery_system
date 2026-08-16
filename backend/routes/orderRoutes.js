const express = require("express");

const Order = require("../../models/Order");

const router = express.Router();

/* PLACE ORDER */

router.post("/place_order", async(req,res)=>{

const order = new Order(req.body);

await order.save();

res.json({
message:"Order Placed"
});

});

/* HOSPITAL ORDERS */

router.get("/hospital_orders/:id", async(req,res)=>{

const data = await Order.find({
hospital_id:req.params.id
});

res.json(data);

});

/* MANUFACTURER ORDERS */

router.get("/manufacturer_orders/:id", async(req,res)=>{

const data = await Order.find({
manufacturer_id:req.params.id
});

res.json(data);

});

/* UPDATE STATUS */

router.post("/update_status", async(req,res)=>{

const {id,status} = req.body;

await Order.findByIdAndUpdate(id,{
status
});

res.json({
message:"Status Updated"
});

});

/* RECEIVED */

router.post("/received", async(req,res)=>{

await Order.findByIdAndUpdate(req.body.id,{
received:"Yes"
});

res.json({
message:"Received"
});

});

/* CANCEL */

router.post("/cancel", async(req,res)=>{

await Order.findByIdAndUpdate(req.body.id,{
status:"Cancelled"
});

res.json({
message:"Cancelled"
});

});

module.exports = router;