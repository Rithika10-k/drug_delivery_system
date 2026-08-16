const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../../models/User");

const router = express.Router();

/* SIGNUP */

router.post("/signup", async(req,res)=>{

const {name,email,password,role} = req.body;

const hashed = await bcrypt.hash(password,10);

let count = await User.countDocuments({role});

count++;

let generated_id="";

if(role==="manufacturer"){
generated_id="MANU"+String(count).padStart(3,"0");
}
else{
generated_id="HOSP"+String(count).padStart(3,"0");
}

const user = new User({
name,
email,
password:hashed,
role,
generated_id
});

await user.save();

res.json({
message:"Signup Success"
});

});

/* LOGIN */

router.post("/login", async(req,res)=>{

const {name,password,role} = req.body;

const user = await User.findOne({
name,
role
});

if(!user){

return res.status(400).json({
message:"User Not Found"
});

}

const isMatch = await bcrypt.compare(
password,
user.password
);

if(!isMatch){

return res.status(400).json({
message:"Invalid Password"
});

}

const token = jwt.sign({
id:user._id
},"SECRETKEY");

res.json({
token,
id:user.generated_id,
name:user.name,
role:user.role
});

});

module.exports = router;