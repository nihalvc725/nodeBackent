const express = require("express");
const newController = require("../controllers/newController");
const newRoutes = express.Router();

newRoutes.get('/add',newController.add);
newRoutes.get('/sub',newController.sub);
newRoutes.get('/multi',newController.multi);
newRoutes.get('/div',newController.div);


module.exports = newRoutes