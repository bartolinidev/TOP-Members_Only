const db = require('../db/queries');

const index = async (req, res, next) => {
  try {
    const messages = await db.getMessages();

    res.render('index', {
      title: 'Member Only',
      messages,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = index;
