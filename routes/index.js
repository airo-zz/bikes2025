var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Горного*/
router.get('/mountain', function(req, res, next) {
    res.send("<h1>Страница Горного Велосипеда</h1>")
});
/* Страница Городского */
router.get('/city', function(req, res, next) {
    res.send("<h1>Страница Городского Велосипеда</h1>")
});

/* Страница Спортивного */
router.get('/sport', function(req, res, next) {
    res.send("<h1>Страница Спортивного Велосипеда</h1>")
});
module.exports = router;