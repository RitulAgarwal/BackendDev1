const express = require('express');
const db = require('../node_tut3_MongoDB/db');
const app = express();
const bodyparser = require('body-parser');
app.use(bodyparser.json()); 
const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);
app.listen(3000, function () {console.log("server is listening on port 3000")});