require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const WaterRequest = require('./models/WaterRequest');
const PriceComplaint = require('./models/PriceComplaint');

const seedData = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany({}),
      WaterRequest.deleteMany({}),
      PriceComplaint.deleteMany({}),
    ]);

    const admin = await User.create({
      name: 'BWSSB Control Admin',
      email: 'admin@nammaneeru.in',
      password: 'password123',
      role: 'admin',
      ward: 'Central Bangalore',
      phone: '080-22238888',
      isVerified: true,
    });

    const [resident1, resident2] = await User.create([
      {
        name: 'Ananya Rao',
        email: 'ananya@example.com',
        password: 'password123',
        role: 'resident',
        ward: 'Whitefield',
        phone: '9845011223',
      },
      {
        name: 'Rohan Deshmukh',
        email: 'rohan@example.com',
        password: 'password123',
        role: 'resident',
        ward: 'Bellandur',
        phone: '9845099887',
      },
    ]);

    const [operator1, operator2] = await User.create([
      {
        name: 'Ramesh Gowda',
        email: 'ramesh.tanker@example.com',
        password: 'password123',
        role: 'operator',
        ward: 'Whitefield',
        phone: '9900123456',
        vehicleNumber: 'KA-01-AG-4421',
        isVerified: true,
      },
      {
        name: 'Suresh Babu',
        email: 'suresh.tanker@example.com',
        password: 'password123',
        role: 'operator',
        ward: 'Bellandur',
        phone: '9900654321',
        vehicleNumber: 'KA-53-B-8810',
        isVerified: false,
      },
    ]);

    await WaterRequest.create([
      {
        resident: resident1._id,
        ward: 'Whitefield',
        address: 'Prestige Shantiniketan, Tower 4, ITPL Main Rd',
        capacityLiters: 12000,
        estimatedPrice: 1000,
        urgency: 'critical',
        status: 'pending',
        notes: 'Borewell dried up completely since yesterday morning.',
      },
      {
        resident: resident1._id,
        ward: 'Mahadevapura',
        address: '42, 3rd Cross, Garudachar Palya',
        capacityLiters: 6000,
        estimatedPrice: 600,
        urgency: 'normal',
        status: 'assigned',
        assignedOperator: operator1._id,
        notes: 'Call security gate before entering.',
      },
      {
        resident: resident2._id,
        ward: 'Bellandur',
        address: 'Green Glen Layout, Block C, Bellandur',
        capacityLiters: 12000,
        estimatedPrice: 1000,
        urgency: 'critical',
        status: 'pending',
        notes: 'Apartment sump below 10%.',
      },
      {
        resident: resident2._id,
        ward: 'HSR Layout',
        address: 'Sector 2, 19th Main, HSR Layout',
        capacityLiters: 6000,
        estimatedPrice: 600,
        urgency: 'normal',
        status: 'delivered',
        assignedOperator: operator1._id,
        notes: 'Delivered on time.',
      },
      {
        resident: resident1._id,
        ward: 'Whitefield',
        address: 'Brookefield Main Road, AECS Layout',
        capacityLiters: 6000,
        estimatedPrice: 600,
        urgency: 'normal',
        status: 'delivered',
        assignedOperator: operator1._id,
      },
      {
        resident: resident2._id,
        ward: 'Marathahalli',
        address: 'Spice Garden Layout, Marathahalli',
        capacityLiters: 6000,
        estimatedPrice: 600,
        urgency: 'critical',
        status: 'pending',
      },
    ]);

    await PriceComplaint.create([
      {
        resident: resident1._id,
        ward: 'Whitefield',
        tankerRegNumber: 'KA-53-C-9921',
        capacityLiters: 6000,
        priceCharged: 2800,
        description: 'Private operator demanded ₹2,800 for a 6,000L load citing summer shortage.',
        status: 'open',
      },
      {
        resident: resident2._id,
        ward: 'Bellandur',
        tankerRegNumber: 'KA-01-D-7104',
        capacityLiters: 12000,
        priceCharged: 3600,
        description: 'Refused to supply at BWSSB capped rate and asked for cash only.',
        status: 'reviewed',
        adminRemarks: 'Forwarded to Mahadevapura Zone Task Force.',
      },
    ]);

    console.log('Seed completed successfully!');
    console.log('Admin:    admin@nammaneeru.in / password123');
    console.log('Resident: ananya@example.com / password123');
    console.log('Operator: ramesh.tanker@example.com / password123');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seedData();
