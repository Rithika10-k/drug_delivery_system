const express = require("express");

const Medicine = require("../../models/Medicine");

const router = express.Router();

/* ADD MEDICINE */

router.post("/add_medicine", async(req,res)=>{

const medicine = new Medicine(req.body);

await medicine.save();

res.json({
message:"Medicine Added"
});

});

/* GET ALL MEDICINES */

router.get("/medicines", async(req,res)=>{

const data = await Medicine.find();

res.json(data);

});

/* MANUFACTURER MEDICINES */

router.get("/manufacturer_medicines/:id", async(req,res)=>{

const data = await Medicine.find({
manufacturer_id:req.params.id
});

res.json(data);

});

module.exports = router;