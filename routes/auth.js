const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { isGuest } = require('../middleware/auth');

router.get('/login', isGuest, (req, res) => {
  res.render('login', { currentPage: 'login', error: null });
});

router.post('/login', isGuest, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('login', {
        currentPage: 'login',
        error: 'E-poçt və şifrə tələb olunur',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.render('login', {
        currentPage: 'login',
        error: 'E-poçt və ya şifrə yanlışdır',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.render('login', {
        currentPage: 'login',
        error: 'E-poçt və ya şifrə yanlışdır',
      });
    }

    req.session.userId = user._id;
    req.session.save(() => {
      res.redirect('/');
    });
  } catch (err) {
    console.error('Login error:', err);
    res.render('login', {
      currentPage: 'login',
      error: 'Xəta baş verdi, yenidən cəhd edin',
    });
  }
});

router.get('/register', isGuest, (req, res) => {
  res.render('register', { currentPage: 'register', error: null });
});

router.post('/register', isGuest, async (req, res) => {
  try {
    const { fullName, email, phone, password, confirmPassword } = req.body;

    if (!fullName || !email || !phone || !password || !confirmPassword) {
      return res.render('register', {
        currentPage: 'register',
        error: 'Bütün sahələri doldurun',
      });
    }

    if (password.length < 6) {
      return res.render('register', {
        currentPage: 'register',
        error: 'Şifrə minimum 6 simvol olmalıdır',
      });
    }

    if (password !== confirmPassword) {
      return res.render('register', {
        currentPage: 'register',
        error: 'Şifrələr uyğun gəlmir',
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.render('register', {
        currentPage: 'register',
        error: 'Bu e-poçt artıq qeydiyyatdan keçib',
      });
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone.trim(),
      password,
    });

    req.session.userId = user._id;
    req.session.save(() => {
      res.redirect('/');
    });
  } catch (err) {
    console.error('Register error:', err);
    res.render('register', {
      currentPage: 'register',
      error: 'Xəta baş verdi, yenidən cəhd edin',
    });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
