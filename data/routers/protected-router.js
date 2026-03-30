const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const MyItems = require("../helpers/protected-model");

const router = express.Router();
const secrets = require("../secrets");

router.get("/my-items", (req, res) => {
  const { id } = req.decodedToken;
  MyItems.getMyItems(id).then((myItems) => {
    res.status(200).json(myItems);
  });
});

router.get("/my-rentals", (req, res) => {
  const { id } = req.decodedToken;
  MyItems.getMyRentals(id).then((myRentals) => {
    res.status(200).json(myRentals);
  });
});

router.post("/my-rentals", (req, res) => {
  const { id } = req.decodedToken;

  let rentalData = req.body;

  rentalData = { ...rentalData, user_id: id };

  MyItems.addRental(rentalData)
    .then((rental) => {
      res.status(201).json(rental);
    })
    .catch((error) => {
      res.status(500).json({ errorMessage: "Error adding rental", error });
    });
});

router.get("/rental-requests/:item_id", (req, res) => {
  const { item_id } = req.params;

  MyItems.getRentalRequests(item_id).then((myRentalRequests) => {
    res.status(200).json(myRentalRequests);
  });
});

module.exports = router;
