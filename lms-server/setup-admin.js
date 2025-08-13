const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

async function createFirstAdmin() {
  try {
    // Connect to MongoDB
    let MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/lms';

    // Add connection parameters for MongoDB Atlas
    if (MONGO_URI.includes('mongodb+srv://')) {
      const separator = MONGO_URI.includes('?') ? '&' : '?';
      MONGO_URI += `${separator}retryWrites=true&w=majority`;
    }

    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('❌ Admin user already exists!');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Registration Number: ${existingAdmin.registrationNumber}`);
      process.exit(0);
    }

    // Admin details (you can modify these)
    const adminData = {
      name: 'System Administrator',
      email: 'rajilms353@gmail.com',
      password: 'Rajeswarii@123', 
      registrationNumber: 'ADMIN' + Math.floor(1000 + Math.random() * 9000).toString(),
      role: 'admin',
      emailVerified: true
    };

    // Hash password
    const hashedPassword = await bcrypt.hash(adminData.password, 10);

    // Create admin user
    const admin = await User.create({
      ...adminData,
      password: hashedPassword
    });

    console.log('✅ Admin user created successfully!');
    console.log('📋 Admin Details:');
    console.log(`   Name: ${admin.name}`);
    console.log(`   Email: ${admin.email}`);
    console.log(`   Registration Number: ${admin.registrationNumber}`);
    console.log(`   Password: ${adminData.password} (change this after first login!)`);
    console.log('\n🔐 You can now login to the admin dashboard');
    console.log('⚠️  Remember to change the password after first login!');

  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

// Run the setup
createFirstAdmin(); 