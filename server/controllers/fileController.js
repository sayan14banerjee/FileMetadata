var multer = require('multer');

// Configure multer storage
var storage = multer.memoryStorage();
var upload = multer({ storage: storage });

exports.handleFileUpload = function (req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const file = req.file;
  const fileMetadata = {
    name: file.originalname,
    type: file.mimetype,
    size: file.size
  };

  res.json(fileMetadata);
};