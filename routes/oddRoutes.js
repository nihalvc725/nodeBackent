const express = require("express");
const oddController = require("../controllers/oddController");
const oddRoutes = express.Router();

oddRoutes.post('/body',oddController.check)

module.exports = oddRoutes