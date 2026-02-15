import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Contact from '../models/Contact.js';
import Product from '../models/Product.js';
import Lead from '../models/Lead.js';
import Expense from '../models/Expense.js';

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...\n');

    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/arihant_heritage');
    console.log('✅ Connected to MongoDB\n');

    // Clear existing data
    await User.deleteMany({});
    await Contact.deleteMany({});
    await Product.deleteMany({});
    await Lead.deleteMany({});
    await Expense.deleteMany({});
    console.log('🗑️  Cleared existing data\n');

    // Create users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@arihant.com',
        password: 'admin123',
        role: 'admin',
        status: 'active'
      },
      {
        name: 'Manager User',
        email: 'manager@arihant.com',
        password: 'manager123',
        role: 'manager',
        status: 'active'
      },
      {
        name: 'Regular User',
        email: 'user@arihant.com',
        password: 'user123',
        role: 'user',
        status: 'active'
      }
    ];

    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
      console.log(`✅ Created user: ${userData.email}`);
    }

    console.log('\n');

    // Create sample products
    const products = [
      {
        name: 'Traditional Temple Design',
        description: 'Beautiful traditional temple design with intricate carvings',
        category: 'temples',
        price: 150000,
        status: 'active',
        featured: true
      },
      {
        name: 'Marble Lord Ganesha Idol',
        description: 'Handcrafted marble Ganesha idol',
        category: 'idols',
        price: 25000,
        status: 'active',
        featured: true
      },
      {
        name: '3D Temple Render',
        description: 'High-quality 3D rendering of temple design',
        category: 'renders',
        price: 5000,
        status: 'active',
        featured: false
      },
      {
        name: 'Pooja Room Decor Set',
        description: 'Complete decor set for home pooja room',
        category: 'homedecor',
        price: 8000,
        status: 'active',
        featured: true
      }
    ];

    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
      console.log(`✅ Created product: ${productData.name}`);
    }

    console.log('\n');

    // Create sample leads
    const leads = [
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91 98765 43210',
        company: 'Temple Trust',
        source: 'website',
        status: 'new',
        notes: 'Interested in large temple project',
        assignedTo: createdUsers[1]._id
      },
      {
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 87654 32109',
        company: null,
        source: 'referral',
        status: 'contacted',
        notes: 'Looking for home pooja room design',
        assignedTo: createdUsers[1]._id
      },
      {
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '+91 76543 21098',
        company: 'Heritage Constructions',
        source: 'social_media',
        status: 'qualified',
        notes: 'Potential for multiple projects'
      }
    ];

    for (const leadData of leads) {
      const lead = new Lead(leadData);
      await lead.save();
      console.log(`✅ Created lead: ${leadData.name}`);
    }

    console.log('\n');

    // Create sample contacts
    const contacts = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+1234567890',
        subject: 'Temple Design Inquiry',
        message: 'I am interested in getting a custom temple design for my home.',
        role: 'homeowner',
        status: 'new'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+0987654321',
        subject: 'Project Quote Request',
        message: 'We are planning to build a large temple and would like to get a quote.',
        role: 'designer',
        status: 'new'
      },
      {
        name: 'Robert Johnson',
        email: 'robert@example.com',
        phone: '+1122334455',
        subject: 'Product Catalog',
        message: 'Can you send me your complete product catalog with pricing?',
        status: 'read'
      }
    ];

    for (const contactData of contacts) {
      const contact = new Contact(contactData);
      await contact.save();
      console.log(`✅ Created contact: ${contactData.name}`);
    }

    console.log('\n');

    // Create sample expenses
    const expenses = [
      {
        title: 'Office Rent - January',
        amount: 50000,
        category: 'utilities',
        date: new Date('2024-01-01'),
        description: 'Monthly office rent payment',
        status: 'paid',
        paidBy: createdUsers[0]._id
      },
      {
        title: 'Raw Materials Purchase',
        amount: 125000,
        category: 'materials',
        date: new Date('2024-01-15'),
        description: 'Marble and stones for temple project',
        status: 'paid',
        paidBy: createdUsers[0]._id
      },
      {
        title: 'Marketing Campaign',
        amount: 30000,
        category: 'marketing',
        date: new Date('2024-01-20'),
        description: 'Social media advertising',
        status: 'approved',
        paidBy: createdUsers[1]._id
      },
      {
        title: 'Staff Salaries',
        amount: 200000,
        category: 'salary',
        date: new Date('2024-01-31'),
        description: 'Monthly salary for 5 employees',
        status: 'paid',
        paidBy: createdUsers[0]._id
      }
    ];

    for (const expenseData of expenses) {
      const expense = new Expense(expenseData);
      await expense.save();
      console.log(`✅ Created expense: ${expenseData.title}`);
    }

    console.log('\n=================================');
    console.log('✅ Database seeding completed!');
    console.log('=================================\n');
    
    console.log('📊 Summary:');
    console.log(`   Users: ${users.length}`);
    console.log(`   Products: ${products.length}`);
    console.log(`   Leads: ${leads.length}`);
    console.log(`   Contacts: ${contacts.length}`);
    console.log(`   Expenses: ${expenses.length}\n`);
    
    console.log('📝 Login Credentials:\n');
    console.log('👤 Admin Account:');
    console.log('   Email: admin@arihant.com');
    console.log('   Password: admin123\n');
    
    console.log('👤 Manager Account:');
    console.log('   Email: manager@arihant.com');
    console.log('   Password: manager123\n');
    
    console.log('👤 User Account:');
    console.log('   Email: user@arihant.com');
    console.log('   Password: user123\n');

    console.log('🚀 You can now start the server with: npm start');
    console.log('🌐 Admin Panel: http://localhost:3000/admin/login\n');

    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seedDatabase();

    console.log('\n');

    // Create sample products for Arihant World
    const arihantProducts = [
      {
        name: 'Traditional Marble Temple',
        description: 'Exquisite handcrafted marble temple with intricate carvings',
        category: 'temples',
        subcategory: 'Traditional',
        price: 250000,
        dimensions: { height: 8, width: 6, depth: 4, unit: 'ft' },
        material: 'White Marble',
        tags: ['traditional', 'marble', 'handcrafted', 'luxury'],
        status: 'active',
        featured: true,
        isFavorite: true,
        images: [{ url: '/images/temple1.png', filename: 'temple1.png', isPrimary: true }]
      },
      {
        name: 'Modern Temple Design',
        description: 'Contemporary temple design with modern aesthetics',
        category: 'temples',
        subcategory: 'Modern',
        price: 180000,
        dimensions: { height: 7, width: 5, depth: 3, unit: 'ft' },
        material: 'Composite Stone',
        tags: ['modern', 'contemporary', 'minimalist'],
        status: 'active',
        featured: true,
        images: [{ url: '/images/temple2.png', filename: 'temple2.png', isPrimary: true }]
      },
      {
        name: 'Lord Ganesha Marble Idol',
        description: 'Beautiful marble Ganesha idol handcrafted by skilled artisans',
        category: 'idols',
        price: 35000,
        dimensions: { height: 2.5, width: 1.5, depth: 1, unit: 'ft' },
        material: 'White Marble',
        tags: ['ganesha', 'marble', 'idol', 'handcrafted'],
        status: 'active',
        featured: true,
        isFavorite: true
      },
      {
        name: '3D Temple Visualization',
        description: 'High-quality 3D render for temple project visualization',
        category: 'renders',
        price: 8000,
        tags: ['3d', 'render', 'visualization', 'digital'],
        status: 'active',
        featured: false
      },
      {
        name: 'Pooja Room Complete Set',
        description: 'Complete pooja room decor set with all essentials',
        category: 'homedecor',
        price: 45000,
        material: 'Mixed Materials',
        tags: ['pooja', 'room', 'decor', 'complete'],
        status: 'active',
        featured: true
      },
      {
        name: 'Modern Art Temple Sculpture',
        description: 'Contemporary art piece inspired by traditional temples',
        category: 'modernarts',
        price: 65000,
        material: 'Bronze',
        tags: ['modern', 'art', 'sculpture', 'contemporary'],
        status: 'active',
        featured: false
      },
      {
        name: 'Religious Wall Art',
        description: 'Beautiful wall art depicting religious themes',
        category: 'wallarts',
        price: 12000,
        material: 'Canvas Print',
        tags: ['wall', 'art', 'religious', 'print'],
        status: 'active',
        featured: false
      }
    ];

    for (const prodData of arihantProducts) {
      const product = new Product(prodData);
      await product.save();
      console.log(`✅ Created product: ${prodData.name}`);
    }

    console.log(`\n✅ Created ${arihantProducts.length} Arihant World products`);
