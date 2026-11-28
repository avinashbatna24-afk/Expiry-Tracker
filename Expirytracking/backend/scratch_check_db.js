const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const mongooseOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true
};

mongoose.connect(process.env.MONGO_URI, mongooseOptions).then(async () => {
  console.log('Connected to DB');
  const Product = require('./models/Product');
  const products = await Product.find({});
  console.log('Total products:', products.length);
  
  for (const p of products) {
    if (!p._id) {
      console.log('Found product without _id:', p);
    }
    // Check batches
    if (p.batches) {
      for (const b of p.batches) {
        if (!b._id) {
          console.log('Found batch without _id in product', p._id);
        }
      }
    }
  }
  
  console.log('Done checking.');
  process.exit(0);
}).catch(console.error);
