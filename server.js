require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const session = require('express-session');

const Coffee = require('./models/Coffee');
const Order = require('./models/Order');

const app = express();

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true
}));

const coffeeData = [
  {
    name: 'Cappuccino',
    price: 120,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
    description: 'Rich espresso with steamed milk foam'
  },
  {
    name: 'Latte',
    price: 140,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
    description: 'Creamy milk coffee'
  },
  {
    name: 'Espresso',
    price: 100,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
    description: 'Strong black coffee'
  },
  {
    name: 'Mocha',
    price: 160,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
    description: 'Chocolate flavored coffee'
  }
];

app.get('/', async (req, res) => {

  let coffees = await Coffee.find();

  if (coffees.length === 0) {

    await Coffee.insertMany(coffeeData);

    coffees = await Coffee.find();
  }

  res.render('index', { coffees });
});

app.get('/cart', (req, res) => {

  const cart = req.session.cart || [];

  res.render('cart', { cart });
});

app.post('/add-to-cart', async (req, res) => {

  const coffee = await Coffee.findById(req.body.id);

  if (!req.session.cart) {
    req.session.cart = [];
  }

  req.session.cart.push(coffee);

  res.redirect('/cart');
});

app.post('/place-order', async (req, res) => {

  const cart = req.session.cart || [];

  let total = 0;

  cart.forEach(item => {
    total += item.price;
  });

  const newOrder = new Order({
    customerName: req.body.customerName,
    items: cart,
    totalAmount: total
  });

  await newOrder.save();

  req.session.cart = [];

  res.redirect('/orders');
});

app.get('/orders', async (req, res) => {

  const orders = await Order.find();

  res.render('orders', { orders });
});

app.get('/admin', async (req, res) => {

  const coffees = await Coffee.find();

  const orders = await Order.find();

  res.render('admin', {
    coffees,
    orders
  });
});

app.post('/add-product', async (req, res) => {

  const coffee = new Coffee({
    name: req.body.name,
    price: req.body.price,
    image: req.body.image,
    description: req.body.description
  });

  await coffee.save();

  res.redirect('/admin');
});

app.post('/delete-product/:id', async (req, res) => {

  await Coffee.findByIdAndDelete(req.params.id);

  res.redirect('/admin');
});

app.listen(process.env.PORT, () => {

  console.log(`Server running on port ${process.env.PORT}`);
});