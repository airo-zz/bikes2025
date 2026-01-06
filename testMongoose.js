const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const bicycle = mongoose.model('bikes', { name: String });

const city = new bicycle({ name: 'city' });

city.save().then(() => console.log('Велосипед сохранён))'));