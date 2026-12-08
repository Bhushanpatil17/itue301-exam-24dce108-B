require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  await Hub.deleteMany({});
  const hubs = await Hub.insertMany([
    { name: 'Anand Central Hub', city: 'Anand', pincode: '388001', isOperational: true },
    { name: 'Ahmedabad West Hub', city: 'Ahmedabad', pincode: '380015', isOperational: true },
    { name: 'Vadodara South Hub', city: 'Vadodara', pincode: '390001', isOperational: true },
    { name: 'Surat Ring Road Hub', city: 'Surat', pincode: '395002', isOperational: false },
  ]);
  console.log(`Seeded ${hubs.length} hubs (1 non-operational)`);

  // Create demo customer and agent if they do not exist
  const hashedPassword = await bcrypt.hash('password123', 10);

  await Customer.findOneAndUpdate(
    { email: 'bhushan@swiftparcel.in' },
    {
      name: 'Bhushan Patil',
      email: 'bhushan@swiftparcel.in',
      password: hashedPassword,
      phone: '9876543210',
      role: 'customer',
    },
    { upsert: true, new: true }
  );

  await Customer.findOneAndUpdate(
    { email: 'agent@swiftparcel.in' },
    {
      name: 'Delivery Agent',
      email: 'agent@swiftparcel.in',
      password: hashedPassword,
      phone: '9876500001',
      role: 'agent',
    },
    { upsert: true, new: true }
  );

  console.log('Seeded demo accounts:');
  console.log('  Customer -> bhushan@swiftparcel.in / password123');
  console.log('  Agent    -> agent@swiftparcel.in / password123');

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
