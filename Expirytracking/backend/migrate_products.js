/**
 * Migration script: reassigns ALL products to the given target user email.
 * Usage: node migrate_products.js <target_email>
 * Example: node migrate_products.js abibatna1234@gmail.com
 */
const mongoose = require('mongoose');
require('dotenv').config();

const targetEmail = process.argv[2];

if (!targetEmail) {
  console.error('Usage: node migrate_products.js <target_email>');
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const User = require('./models/User');
  const Product = require('./models/Product');

  const user = await User.findOne({ email: targetEmail });
  if (!user) {
    console.error(`No user found with email: ${targetEmail}`);
    console.log('Make sure you have signed up first!');
    process.exit(1);
  }

  console.log(`Found user: ${user.name} (${user._id})`);

  const result = await Product.updateMany({}, { $set: { userId: user._id } });
  console.log(`✅ Migrated ${result.modifiedCount} products to ${targetEmail}`);

  process.exit(0);
}).catch(err => {
  console.error('DB connection error:', err.message);
  process.exit(1);
});
