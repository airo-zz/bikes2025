var express = require('express');
var router = express.Router();
var Bikes = require('../models/bike').Bikes;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с Bikes');
});
/* Страница bikes */
router.get("/:nick", checkAuth, async function(req, res, next) {

   var bikes = await Bikes.find({nick: req.params.nick});
   console.log(bikes)
   if(!bikes.length) return next(new Error("Нет такого велосипеда в наличии"))
       var bike = bikes[0];
       res.render('bike', {
           title: bike.title,
           picture: bike.avatar,
           desc: bike.desc
       })
});
module.exports = router;

