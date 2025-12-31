const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

// Load env vars
dotenv.config({ path: './config/config.env' });

// Connect to database
mongoose.connect(process.env.MONGO_URI);

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.',
    category: 'Headphones',
    seller: 'TechStore',
    stock: 50,
    ratings: 4.5,
    numOfReviews: 120,
    images: [
      {
        public_id: 'headphones_1',
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
      }
    ],
    user: null // Will be set after creating admin user
  },
  {
    name: 'Smartphone 128GB',
    price: 599.99,
    description: 'Latest generation smartphone with advanced camera system, fast processor, and all-day battery life.',
    category: 'Electronics',
    seller: 'MobileWorld',
    stock: 30,
    ratings: 4.7,
    numOfReviews: 250,
    images: [
      {
        public_id: 'phone_1',
        url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Laptop Pro 15"',
    price: 1299.99,
    description: 'Powerful laptop with high-resolution display, fast SSD storage, and long battery life. Ideal for work and creative projects.',
    category: 'Laptops',
    seller: 'ComputerHub',
    stock: 25,
    ratings: 4.6,
    numOfReviews: 180,
    images: [
      {
        public_id: 'laptop_1',
        url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Digital Camera 24MP',
    price: 449.99,
    description: 'Professional digital camera with 24MP sensor, 4K video recording, and interchangeable lens system.',
    category: 'Cameras',
    seller: 'PhotoGear',
    stock: 15,
    ratings: 4.8,
    numOfReviews: 95,
    images: [
      {
        public_id: 'camera_1',
        url: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&auto=format&fit=crop'
      }
    ],
    user: null
  },
  {
    name: 'Running Shoes',
    price: 89.99,
    description: 'Comfortable running shoes with cushioned sole, breathable material, and excellent grip for all terrains.',
    category: 'Clothes/Shoes',
    seller: 'SportZone',
    stock: 100,
    ratings: 4.4,
    numOfReviews: 200,
    images: [
      {
        public_id: 'shoes_1',
        url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Coffee Maker Deluxe',
    price: 129.99,
    description: 'Programmable coffee maker with thermal carafe, 12-cup capacity, and auto-shutoff feature.',
    category: 'Home',
    seller: 'HomeEssentials',
    stock: 40,
    ratings: 4.3,
    numOfReviews: 150,
    images: [
      {
        public_id: 'coffee_1',
        url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80'
      }
    ],
    user: null
  },
  {
    name: 'Wireless Mouse',
    price: 29.99,
    description: 'Ergonomic wireless mouse with precision tracking, long battery life, and comfortable design.',
    category: 'Accessories',
    seller: 'TechStore',
    stock: 200,
    ratings: 4.2,
    numOfReviews: 300,
    images: [
      {
        public_id: 'mouse_1',
        url: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Yoga Mat Premium',
    price: 39.99,
    description: 'Non-slip yoga mat with extra cushioning, eco-friendly materials, and carrying strap included.',
    category: 'Sports',
    seller: 'FitnessWorld',
    stock: 75,
    ratings: 4.5,
    numOfReviews: 110,
    images: [
      {
        public_id: 'yoga_1',
        url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&auto=format&fit=crop'
      }
    ],
    user: null
  },
  {
    name: 'Backpack Travel',
    price: 59.99,
    description: 'Durable travel backpack with multiple compartments, laptop sleeve, and water-resistant material.',
    category: 'Accessories',
    seller: 'TravelGear',
    stock: 60,
    ratings: 4.6,
    numOfReviews: 140,
    images: [
      {
        public_id: 'backpack_1',
        url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Smart Watch',
    price: 199.99,
    description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, GPS, and smartphone notifications.',
    category: 'Electronics',
    seller: 'TechStore',
    stock: 35,
    ratings: 4.7,
    numOfReviews: 220,
    images: [
      {
        public_id: 'watch_1',
        url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Gaming Keyboard',
    price: 79.99,
    description: 'Mechanical gaming keyboard with RGB backlighting, programmable keys, and fast response time.',
    category: 'Accessories',
    seller: 'GameZone',
    stock: 45,
    ratings: 4.4,
    numOfReviews: 170,
    images: [
      {
        public_id: 'keyboard_1',
        url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'
      }
    ],
    user: null
  },
  {
    name: 'Tablet 10"',
    price: 299.99,
    description: 'High-resolution tablet with fast processor, long battery life, and support for digital pen.',
    category: 'Electronics',
    seller: 'TechStore',
    stock: 20,
    ratings: 4.5,
    numOfReviews: 130,
    images: [
      {
        public_id: 'tablet_1',
        url: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&auto=format&fit=crop&q=80'
      }
    ],
    user: null
  }
];

// Import data
const importData = async () => {
  try {
    // First, create or get an admin user
    let adminUser = await User.findOne({ email: 'admin@eshop.com' });
    
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@eshop.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created');
    }

    // Set user for all products
    sampleProducts.forEach(product => {
      product.user = adminUser._id;
    });

    // Delete existing products
    await Product.deleteMany();
    console.log('Existing products deleted');

    // Create products
    await Product.create(sampleProducts);
    console.log('Sample products imported successfully');

    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

// Delete data
const deleteData = async () => {
  try {
    await Product.deleteMany();
    console.log('All products deleted');
    process.exit();
  } catch (error) {
    console.error('Error deleting data:', error);
    process.exit(1);
  }
};

// Run seeder
if (process.argv[2] === '-i') {
  importData();
} else if (process.argv[2] === '-d') {
  deleteData();
} else {
  console.log('Usage: node seeder.js -i (import) or -d (delete)');
  process.exit();
}

