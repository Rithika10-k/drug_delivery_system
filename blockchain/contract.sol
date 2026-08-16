// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

contract DrugSupplyChain {

struct Order {

string hospitalId;
string manufacturerId;
string medicineName;
uint quantity;
string status;

}

Order[] public orders;

function addOrder(
string memory hospitalId,
string memory manufacturerId,
string memory medicineName,
uint quantity,
string memory status
) public {

orders.push(
Order(
hospitalId,
manufacturerId,
medicineName,
quantity,
status
)
);

}

}