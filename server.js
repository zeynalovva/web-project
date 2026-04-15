require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo').MongoStore;
const connectDB = require('./config/db');
const User = require('./models/User');
const carsRouter = require('./routes/cars');
const authRouter = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: 'sessions',
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      httpOnly: true,
      sameSite: 'lax',
    },
  })
);

app.use(async (req, res, next) => {
  res.locals.user = null;
  if (req.session && req.session.userId) {
    try {
      const user = await User.findById(req.session.userId).select('-password');
      res.locals.user = user;
    } catch (err) {
      console.error('User lookup error:', err);
    }
  }
  next();
});

app.use('/', authRouter);
app.use('/', carsRouter);

app.listen(PORT, () => {
  console.log(`Server running!`);
});
