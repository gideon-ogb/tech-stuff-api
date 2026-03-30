const router = require("express").Router();

const Item = require("../helpers/item-model");
const authenticator = require("../../middleware/authenticator.js");

router.get("/", (req, res) => {
  Item.find()
    .then((items) => {
      res.status(200).json(
        items.map((item) => ({
          ...item,
          availability: Boolean(item.availability),
        }))
      );
    })
    .catch((error) => {
      res.status(500).json({ errorMessage: "Error fetching items", error });
    });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  Item.findById(id)
    .then((item) => {
      res.status(200).json(item);
    })
    .catch((error) => {
      res.status(500).json({ errorMessage: "Error fetching items", error });
    });
});

router.post("/", authenticator, (req, res) => {
  const { id } = req.decodedToken;

  let itemData = req.body;

  itemData = { ...itemData, user_id: id };

  Item.add(itemData)
    .then((addedItem) => {
      res.status(201).json(addedItem);
    })
    .catch((err) => {
      res.status(500).json({ errorMessage: "Error adding item", err });
    });
});

router.patch("/:id", authenticator, (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  Item.update(updatedData, id)
    .then((updatedItem) => {
      res.status(200).json(updatedItem);
    })
    .catch((err) => {
      res.status(500).json({ errorMessage: "Error updating item", err });
    });
});

router.delete("/:id", authenticator, (req, res) => {
  const { id } = req.params;

  Item.remove(id)
    .then((deleted) => {
      if (deleted === 1) {
        res.status(204).end();
      } else {
        res.status(404).json({ errorMessage: "Item not found" });
      }
    })
    .catch((err) => {
      res.status(500).json({ errorMessage: "Error deleting item", err });
    });
});

module.exports = router;
