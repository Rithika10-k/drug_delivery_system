async function generateBlockchainHash(order){
const hash =
"0x"+
Math.random().toString(16).substring(2,18);
return hash;
}
module.exports = generateBlockchainHash;