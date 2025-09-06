var express = require('express');
var multer  = require('multer');
var router = express.Router();

// Configure multer with default storage (memory)
var upload = multer().single('upfile');

router.post('/fileanalyse', function(req, res) {
  upload(req, res, function (err) {
    if (err) {
      return res.status(500).json({ error: "An error occurred uploading the file." });
    }
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }
    // Send back file metadata
    return res.json({
      name: req.file.originalname,
      type: req.file.mimetype,
      size: req.file.size
    });
  });
});

module.exports = router;