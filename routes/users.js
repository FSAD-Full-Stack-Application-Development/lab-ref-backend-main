var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  users = [
    { id: 1, email: 'puskar', password: '123456' }, 
    { id: 2, email: 'arun', password: 'abcdef'}
  ]

  res.send(users)
});

router.post('/login', function(req, res, next) {
  //Queried from our DB
  users = [
    { id: 1, email: 'puskar', password: '123456' }, 
    { id: 2, email: 'arun', password: 'abcdef'}
  ]

  const { email, password } = req.body;

  for (let user of users) {
    if (user.email == email && user.password == password){
      return res.sendStatus(200)
    }
  }

  res.sendStatus(500)
})

module.exports = router;
