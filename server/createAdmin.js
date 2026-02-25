const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Update the test user to admin
    const result = await User.findOneAndUpdate(
      { email: 'test@example.com' },
      { role: 'admin' },
      { new: true }
    );

    if (result) {
      console.log('Admin user created successfully:');
      console.log('Email:', result.email);
      console.log('Role:', result.role);
    } else {
      // Create a new admin user if test user doesn't exist
      const admin = await User.create({
        name: 'Admin',
        email: 'admin@example.com',
        password: 'admin123',
        phone: '9999999999',
        role: 'admin'
      });
      console.log('New admin user created:');
      console.log('Email:', admin.email);
      console.log('Password: admin123');
      console.log('Role:', admin.role);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

createAdmin();