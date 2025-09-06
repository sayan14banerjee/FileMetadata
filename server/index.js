var express = require('express');
var cors = require('cors');
var path = require('path');
var fileRoutes = require('./routes/fileRoutes');
require('dotenv').config();

var app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Mount routes so that POST /api/fileanalyse is handled correctly
app.use('/api', fileRoutes);

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port);
});