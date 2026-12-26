const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const db = require('../db/queries');

// Setting up the LocalStrategy
const strategy = new LocalStrategy(async (username, password, done) => {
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
});

passport.use(strategy);

// Sessions and serialization
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const rows = await db.getUserById({ id });
    const user = rows[0];

    done(null, user);
  } catch (err) {
    done(err);
  }
});
