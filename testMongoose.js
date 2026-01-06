const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const bicycleSchema = new mongoose.Schema({ 
  name: String 
});

bicycleSchema.methods.show = function () {
  console.log(`${this.name} — в магазине прямо сейчас!`);
};

const Bicycle = mongoose.model('Bikes', bicycleSchema);

const city = new Bicycle({ name: 'City Bike' });
city.save().then(() => {
  console.log('Велосипед сохранён!');
  city.show();  // ← вот здесь сработает наш метод
});