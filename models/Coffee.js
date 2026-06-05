const mongoose = require('mongoose');

const coffeeSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  description: String
});

module.exports = mongoose.model('Coffee', coffeeSchema);