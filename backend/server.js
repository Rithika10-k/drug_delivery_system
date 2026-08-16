const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const medicineRoutes = require("./routes/medicineRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/drug_delivery_system")
.then(()=>{
console.log("MongoDB Connected");
})
.catch((err)=>{
console.log(err);
});

app.use(express.static(path.join(__dirname,"../frontend")));

app.use("/",authRoutes);
app.use("/",medicineRoutes);
app.use("/",orderRoutes);
app.use("/",paymentRoutes);
app.use("/",adminRoutes);

app.get("/",(req,res)=>{

res.sendFile(
path.join(__dirname,"../frontend/login.html")
);

});

const PORT = 5000;

app.listen(PORT,()=>{

console.log(`
=================================
SERVER RUNNING SUCCESSFULLY
=================================

Open Browser:

http://localhost:5000

OR

http://localhost:5000/login.html

=================================
`);

});