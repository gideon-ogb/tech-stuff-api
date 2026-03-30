const router = require("express").Router();

const Category = require("../helpers/category-model");
const authenticator = require("../../middleware/authenticator.js")

router.get("/", (req, res) => {
  Category.find()
    .then((categories) => {
      res.status(200).json(categories);
    })
    .catch((error) => {
      res
        .status(500)
        .json({ errorMessage: "Error fetching categories", error });
    });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  Category.findById(id)
    .then((category) => {
      res.status(200).json(category);
    })
    .catch((error) => {
      res.status(500).json({ errorMessage: "Error fetching category", error });
    });
});

router.post("/", authenticator, (req, res) => {
  const categoryData = req.body;

  if (!categoryData.name) {
    res
      .status(400)
      .json({ errorMessage: "You must enter a name for the category" });
  } else {
    Category.add(categoryData)
      .then((category) => {
        res.status(201).json(category);
      })
      .catch((e) => {
        res
          .status(500)
          .json({ errorMessage: "Error adding category", error: e });
      });
  }
});

router.patch("/:id", authenticator, (req, res) => {
  const updatedData = req.body;
  const { id } = req.params;

  Category.update(updatedData, id)
    .then((updated) => {
      res.status(200).json(updated);
    })
    .catch((e) => {
      res
        .status(500)
        .json({ errorMessage: "Error updating category", error: e });
    });
});

router.delete("/:id", authenticator, (req, res) => {
  const { id } = req.params;

  Category.remove(id).then((deleted) => {
    if (deleted) {
      res.status(204).end();
    } else {
      res.status(500).json({ errorMessage: "Error deleting category" });
    }
  });
});

module.exports = router;
