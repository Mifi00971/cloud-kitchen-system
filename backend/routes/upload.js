const router = require("express").Router();
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/", upload.single("image"), (req, res) => {
  const imageUrl = `https://cloud-kitchen-api-37qt.onrender.com/uploads/${req.file.filename}`;
  res.json({
    imageUrl,
  });
});

module.exports = router;