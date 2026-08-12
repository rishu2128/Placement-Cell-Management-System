const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const adminExists = await User.findOne({ email: 'admin@placement.com' });

    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@placement.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Admin user seeded');
      console.log('Credentials: admin@placement.com / admin123');
    } else {
      console.log('Admin already exists');
    }
    
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();
