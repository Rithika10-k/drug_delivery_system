const express = require("express");

const User = require("../../models/User");
const Order = require("../../models/Order");
const Medicine = require("../../models/Medicine");

const router = express.Router();

router.get("/admin/users", async(req,res)=>{

const users = await User.find();

res.json(users);

});

router.get("/admin/orders", async(req,res)=>{

const orders = await Order.find();

res.json(orders);

});

router.get("/admin/medicines", async(req,res)=>{

const medicines = await Medicine.find();

res.json(medicines);

});

module.exports = router;