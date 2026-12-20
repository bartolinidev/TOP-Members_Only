const { Router } = require('express');
const indexRouter = Router();
const indexController = require('../controllers/indexController');

// GET /
indexRouter.get('/', (req, res) => {
  res.redirect('/home');
});

// GET /index
indexRouter.get('/home', indexController);

module.exports = indexRouter;
