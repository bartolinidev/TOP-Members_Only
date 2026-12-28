const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const db = require('../db/queries');

// Setting up the LocalStrategy
const formFields = {
  // Passport recognizes fields named 'username' & 'password' automatically, this object can be skipped in such case and not passed as an argument in new LocalStrategy invocation - this is just for drill the technique
  usernameField: 'username',
  passwordField: 'password',
};

const verifyCallback = async (username, password, done) => {
  username = username.trim().toLowerCase();
  try {
    const rows = await db.getUserByUsername({ username });
    const user = rows[0];

    if (!user) {
      return done(null, false, { message: 'Incorrect username' });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      // passwords do not match!
      return done(null, false, { message: 'Incorrect password' });
    }

    return done(null, user);
  } catch (err) {
    return done(err);
  }
};

const strategy = new LocalStrategy(formFields, verifyCallback);

passport.use(strategy);

// Sessions and serialization
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const rows = await db.getUserById({ id });
    // Change for null if user doesn't exist (is undefined)
    const user = rows[0] || null;

    done(null, user);
  } catch (err) {
    done(err);
  }
});
