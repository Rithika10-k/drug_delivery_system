const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

order_id:String,

hospital_id:String,

manufacturer_id:String,

amount:Number,

payment_method:String,

payment_status:{
type:String,
default:"Paid"
},

payment_date:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("Payment",paymentSchema);