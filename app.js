const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const db = require('./config/db');
const postRoutes = require('./routes/postRoutes');

const app = express();

// connect DB
 db.connect();

// middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// routes
app.use('/', postRoutes);

// start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});