const express = require("express");
const sampleController = require("../controllers/sampleController");
const sampleRoutes = express.Router();

sampleRoutes.get('/sample',sampleController.sample)
sampleRoutes.get('/name',sampleController.name)

module.exports = sampleRoutes