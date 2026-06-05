const express = require('express');
const router = express.Router();
const Coffee = require('../models/Coffee');

router.get('/all-coffees', async (req, res) => {
  const coffees = await Coffee.find();
  res.json(coffees);
});

module.exports = router;