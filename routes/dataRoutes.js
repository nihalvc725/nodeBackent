const express = require("express");
const dataController = require("../controllers/dataController");
const dataRoutes = express.Router();

dataRoutes.post('/body',dataController.Body)

dataRoutes.get('/params/:name',dataController.reqParams);

dataRoutes.get('/query',dataController.reqQuery);

dataRoutes.get('/check/:num', dataController.check);

dataRoutes.get('/sum', dataController.sum);

module.exports = dataRoutes