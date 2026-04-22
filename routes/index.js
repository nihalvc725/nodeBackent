const express = require("express");
const sampleRoutes = require("./sampleRoutes");
const newRoutes = require("./newRoutes");
const dataController = require("../controllers/dataController");
const dataRoutes = require("./dataRoutes");
const oddRoutes = require("./oddRoutes");
const router = express.Router();

router.use('/home',sampleRoutes);

router.use('/new',newRoutes);

router.use('/data',dataRoutes)

router.use('/odd',oddRoutes)

module.exports = router;