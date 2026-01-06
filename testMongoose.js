const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Bikes = require('./models/bike.js').Bikes



var bikes = new Bikes({
   title: "City Bikes",
   nick: "city",

})
bikes.save();
