require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const seedHubs = [
  { name: 'Ahmedabad Central Hub', city: 'Ahmedabad', pincode: '380001', isOperational: true },
  { name: 'Surat Textile Hub', city: 'Surat', pincode: '395003', isOperational: true },
  { name: 'Vadodara Express Hub', city: 'Vadodara', pincode: '390001', isOperational: true },
  { name: 'Rajkot Maintenance Hub', city: 'Rajkot', pincode: '360001', isOperational: false },
];

async function seed() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set in .env');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  const existingHubs = await Hub.countDocuments();
  if (existingHubs === 0) {
    await Hub.insertMany(seedHubs);
    console.log('Seeded 4 hubs (1 non-operational)');
  } else {
    console.log(`Hubs already exist (${existingHubs}), skipping hub seed`);
  }

  const agentEmail = 'agent@swiftparcel.in';
  const existingAgent = await Customer.findOne({ email: agentEmail });
  if (!existingAgent) {
    const hashedPassword = await bcrypt.hash('Agent@123', 10);
    await Customer.create({
      name: 'SwiftParcel Agent',
      email: agentEmail,
      password: hashedPassword,
      phone: '9876543210',
      role: 'agent',
    });
    console.log('Seeded default agent: agent@swiftparcel.in / Agent@123');
  } else {
    console.log('Default agent already exists');
  }

  await mongoose.disconnect();
  console.log('Seed complete');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
