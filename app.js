const express = require('express');
const app = express();
const path = require('node:path');
const session = require('express-session');
const passport = require('passport');
require('dotenv').config();
const indexRouter = require('./routes/indexRouter');
const signUpRouter = require('./routes/signUpRouter');

// Static paths

const assetsPath = path.join(__dirname, 'public');
app.use(express.static(assetsPath));

// Views

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      // Prevent JS on client side from accessing the session cookie (XSS defense)
      httpOnly: true,
      // Send the cookie on same-site and top-level cross-site navigations to reduce Cross-site request forgery (CSRF) risk
      sameSite: 'lax',
      // Require HTTPS in production but allowing local HTTP development
      secure: process.env.NODE_ENV === 'production',
    },
  }),
);

require('./config/passport');
app.use(passport.initialize());
app.use(passport.session());

if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(req.session);
    console.log(req.user);
    next();
  });
}

// Custom middleware that will simplify access the current user in views
app.use((req, res, next) => {
  res.locals.currentUser = req.user || null;
  next();
});

// Routes

app.use('/', indexRouter);
app.use('/sign-up', signUpRouter);

// Catch-all (Custom 404 for unmatched routes)
app.use((req, res) => {
  res.status(404).render('errors/404', { title: '404 - Not Found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || 500;

  if (status === 404) {
    return res.status(404).render('errors/404', { title: '404 - Not Found' });
  }

  // Hide potential infrastructure details leak
  const safeMessage =
    status === 500
      ? 'Internal server error. Please try again later.'
      : err.message || 'Something went wrong!';

  res.status(status).render('errors/errorGlobal', {
    title: `Error ${status}`,
    message: safeMessage,
  });
});

// Port

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Listening on port ${PORT}!`);
});
