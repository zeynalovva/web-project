const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Car = require('../models/Car');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'public', 'uploads')),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(ext && mime ? null : new Error('Yalnız şəkil faylları yüklənə bilər'), ext && mime);
  },
}).array('images', 10);

const makes = ['Mercedes-Benz', 'BMW', 'Toyota', 'Hyundai', 'Lexus', 'Kia', 'Chevrolet', 'Nissan', 'Audi', 'Volkswagen', 'Land Rover', 'Honda'];
const cities = ['Bakı', 'Gəncə', 'Sumqayıt', 'Lənkəran', 'Mingəçevir', 'Şəki'];
const fuelTypes = ['Benzin', 'Dizel', 'Hibrid', 'Elektrik', 'Qaz'];
const transmissions = ['Avtomat', 'Mexaniki', 'Robot', 'Variator'];
const bodyTypes = ['Sedan', 'SUV', 'Hetçbek', 'Universal', 'Kupe', 'Minivan', 'Pikap'];
const colors = ['Ağ', 'Qara', 'Boz', 'Gümüşü', 'Göy', 'Qırmızı', 'Yaşıl', 'Mavi', 'Qəhvəyi', 'Sarı'];

const { isAuthenticated } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const cars = await Car.find().lean();
  const premiumCars = await Car.find({ isPremium: true }).lean();
  const latestCars = await Car.find().sort({ _id: -1 }).lean();
  res.render('index', { cars, premiumCars, latestCars, makes, cities, bodyTypes, currentPage: 'home' });
});

router.get('/search', async (req, res) => {
  const q = req.query;
  const filter = {};

  if (q.make) filter.make = q.make;
  if (q.model) filter.model = { $regex: q.model, $options: 'i' };
  if (q.city) filter.city = q.city;
  if (q.bodyType) filter.bodyType = q.bodyType;
  if (q.fuelType) filter.fuelType = q.fuelType;
  if (q.transmission) filter.transmission = q.transmission;
  if (q.minPrice || q.maxPrice) {
    filter.price = {};
    if (q.minPrice) filter.price.$gte = Number(q.minPrice);
    if (q.maxPrice) filter.price.$lte = Number(q.maxPrice);
  }
  if (q.minYear || q.maxYear) {
    filter.year = {};
    if (q.minYear) filter.year.$gte = Number(q.minYear);
    if (q.maxYear) filter.year.$lte = Number(q.maxYear);
  }

  const results = await Car.find(filter).lean();

  res.render('results', {
    results,
    query: q,
    makes,
    cities,
    bodyTypes,
    fuelTypes,
    transmissions,
    currentPage: 'search',
  });
});

router.get('/cars/:id', async (req, res) => {
  const car = await Car.findById(req.params.id).lean();
  if (!car) return res.status(404).send('Elan tapılmadı');
  res.render('car-detail', { car, currentPage: '' });
});

router.get('/create', isAuthenticated, (req, res) => {
  res.render('create-ad', { makes, cities, bodyTypes, fuelTypes, transmissions, colors, currentPage: 'create' });
});

router.post('/create', isAuthenticated, (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).send(err.message);
    }

    const images = req.files ? req.files.map(f => '/uploads/' + f.filename) : [];

    console.log('Yüklənmiş şəkillər:', images);
    await Car.create({
      make: req.body.make,
      model: req.body.model,
      year: Number(req.body.year),
      bodyType: req.body.bodyType,
      color: req.body.color,
      city: req.body.city,
      engine: req.body.engine,
      enginePower: req.body.enginePower ? Number(req.body.enginePower) : undefined,
      fuelType: req.body.fuelType,
      transmission: req.body.transmission,
      mileage: Number(req.body.mileage),
      isNew: req.body.isNew === 'true',
      price: Number(req.body.price),
      description: req.body.description,
      sellerName: req.body.sellerName,
      sellerPhone: req.body.sellerPhone,
      images,
    });

    res.redirect('/?created=1');
  });
});

module.exports = router;
