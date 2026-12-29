const { Router } = require('express');
const signUpRouter = Router();
const signUpControllerGet = require('../controllers/signUpControllerGet');
const signUpControllerPost = require('../controllers/signUpControllerPost');

// GET /sign-up
signUpRouter.get('/', signUpControllerGet);

// POST /sign-up
signUpRouter.post('/', signUpControllerPost);

module.exports = signUpRouter;
