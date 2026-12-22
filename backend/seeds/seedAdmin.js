require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const dns = require('dns');

// Force Node.js to use public DNS servers to resolve MongoDB SRV records
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require('mongoose');
const User = require('../models/User');
const Settings = require('../models/Settings');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create super admin if not exists, or update password
    const existingAdmin = await User.findOne({ email: 'riyancrackers@gmail.com' });
    if (!existingAdmin) {
      await User.create({
        name: 'Super Admin',
        email: 'riyancrackers@gmail.com',
        password: 'Riyan@2023',
        phone: '7550112122',
        role: 'superAdmin',
      });
      console.log('Super Admin created:');
      console.log('  Email: riyancrackers@gmail.com');
      console.log('  Password: Riyan@2023');
    } else {
      existingAdmin.password = 'Riyan@2023';
      await existingAdmin.save();
      console.log('Super Admin already exists. Password updated to Riyan@2023.');
    }

    // Initialize settings if not exists
    await Settings.getSettings();
    console.log('Settings initialized.');

    await mongoose.disconnect();
    console.log('Done! Disconnected from MongoDB.');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedAdmin();
