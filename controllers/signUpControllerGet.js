const signUpControllerGet = (req, res) => {
  res.render('signUp', {
    title: 'Create an account',
  });
};

module.exports = signUpControllerGet;
