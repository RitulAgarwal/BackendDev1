const express = require('express');
const db = require('../node_tut3_MongoDB/db');
require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const app = express();
const bodyparser = require('body-parser');
app.use(bodyparser.json()); 
const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);
const PORT  = process.env.PORT || 3000;

app.listen(PORT, function () {console.log("server is listening on port 3000")});