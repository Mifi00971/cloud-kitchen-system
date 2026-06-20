const router = require("express").Router();
const Menu = require("../models/Menu");

/* GET ALL MENU ITEMS */
router.get("/", async (req, res) => {
  try {
    const items = await Menu.find();
    res.json(items);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ADD MENU ITEM */
router.post("/", async (req, res) => {
  try {
    const item = new Menu(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* UPDATE MENU ITEM */
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Menu.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedItem);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* DELETE MENU ITEM */
router.delete("/:id", async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ message: "Menu item deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;