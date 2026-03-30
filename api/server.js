const express = require("express");

const server = express();

const categoryRouter = require("../data/routers/category-router.js");
const itemRouter = require("../data/routers/item-router.js");
const authRouter = require("../data/routers/auth-router.js");
const protectedRouter = require("../data/routers/protected-router.js");

const authenticator = require("../middleware/authenticator.js");

server.use(express.json());
server.use("/api/categories", categoryRouter);
server.use("/api/items", itemRouter);
server.use("/api", authRouter);
server.use("/api/protected", authenticator, protectedRouter);

server.get("/", (req, res) => {
  res.status(200).json({ server: "up" });
});

module.exports = server;
