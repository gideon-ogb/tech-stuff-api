const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const router = express.Router();
const secrets = require("../secrets");

const User = require("../helpers/auth-model.js");

router.post("/register", (req, res) => {
  const userData = req.body;
  const rounds = process.env.HASH_ROUNDS || 12;

  const hash = bcrypt.hashSync(userData.password, rounds);

  userData.password = hash;

  User.add(userData)
    .then((userCreated) => {
      res.status(201).json(userCreated);
    })
    .catch((err) => {
      res.status(500).json({ errorMessage: "User could not be register", err });
    });
});

router.post("/login", (req, res) => {
  const userData = req.body;
  const { username, password } = userData;


  User.findByUsername(username)
    .then((user) => {
      if (bcrypt.compareSync(password, user.password)) {
        const token = generateToken(user);

        res.status(200).json({ message: `Welcome, ${username}!`, token });
      } else {
        res.status(401).json({ errorMessage: "Wrong username or password!" });
      }
    })
    .catch((error) => {
      res.status(500).json({ errorMessage: "Login failed!" });
    });
});

function generateToken(user) {
  const payload = {
    id: user.id,
    username: user.username,
  };

  const secret = secrets.JWT_SECRET;

  const options = {
    expiresIn: "1d",
  };

  return jwt.sign(payload, secret, options);
}

module.exports = router;
