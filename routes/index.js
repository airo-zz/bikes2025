var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Горного */
router.get('/mountain', function(req, res, next) {
    res.render('bike', {
        title: "Mountain Bike",
        picture: "images/mountain.jpg",
        desc: "Прочный, внедорожный, амортизаторы, тормоза, колёса, цепь, рама, шины, подвеска, скорость, трасса, камни, горы, подъем, спуск, велосипедист, шлем, ручки, комфорт, устойчивость."
    });
});
/* Страница Спортивного */
router.get('/sport', function(req, res, next) {
    res.render('bike', {
        title: "Sport Bike",
        picture: "images/sport.jpg",
        desc: "Лёгкий, аэродинамичный, шоссейный, рама, карбон, скорость, педали, колёса, гонка, тренировка, трек, гонщик, шлем, шины, цепь, ручки, упор, седло, ритм, соревнование."
    });
});
/* Страница Городского */
router.get('/city', function(req, res, next) {
    res.render('bike', {
        title: "City Bike",
        picture: "images/city.jpg",
        desc: "Лёгкий, удобный, руль, седло, корзина, багажник, тормоза, педали, шины, скорость, комфорт, дорожка, прогулка, город, асфальт, стиль, отражатели, звонок, покрышки, безопасность."
    });
});

module.exports = router;

