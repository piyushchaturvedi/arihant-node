import express from 'express';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Lead from '../models/Lead.js';
import Contact from '../models/Contact.js';
import Expense from '../models/Expense.js';

const router = express.Router();

// Middleware to check if user is authenticated
const isAuthenticated = (req, res, next) => {
  if (req.session.userId) {
    next();
  } else {
    res.redirect('/admin/login');
  }
};

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Login page
router.get('/login', (req, res) => {
  if (req.session.userId) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { error: null });
});

// Login POST
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render('admin/login', { error: 'Please enter both email and password' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.render('admin/login', { error: 'Invalid email or password' });
    }

    const isValidPassword = await user.comparePassword(password);

    if (!isValidPassword) {
      return res.render('admin/login', { error: 'Invalid email or password' });
    }

    if (user.status !== 'active') {
      return res.render('admin/login', { error: 'Your account is inactive' });
    }

    req.session.userId = user._id.toString();
    req.session.userName = user.name;
    req.session.userEmail = user.email;
    req.session.userRole = user.role;

    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.render('admin/login', { error: 'Login failed' });
      }
      res.redirect('/admin/dashboard');
    });

  } catch (error) {
    console.error('Login error:', error);
    res.render('admin/login', { error: 'An error occurred' });
  }
});

// Dashboard
router.get('/dashboard', isAuthenticated, async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.countDocuments(),
      totalProducts: await Product.countDocuments(),
      totalLeads: await Lead.countDocuments(),
      newContacts: await Contact.countDocuments({ status: 'new' }),
      totalExpenses: await Expense.aggregate([
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]).then(result => result[0]?.total || 0)
    };

    res.render('admin/dashboard', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      stats
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.render('admin/dashboard', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      stats: {}
    });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error('Logout error:', err);
    res.redirect('/admin/login');
  });
});

// ============================================
// USER MANAGEMENT ROUTES
// ============================================

// List all users
router.get('/users', isAuthenticated, async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.render('admin/users', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      users,
      success: req.query.success,
      error: req.query.error
    });
  } catch (error) {
    console.error('Users list error:', error);
    res.redirect('/admin/dashboard');
  }
});

// Add user page
router.get('/users/add', isAuthenticated, (req, res) => {
  res.render('admin/add-user', {
    user: {
      name: req.session.userName,
      email: req.session.userEmail,
      role: req.session.userRole
    },
    error: null
  });
});

// Create user
router.post('/users/add', isAuthenticated, async (req, res) => {
  try {
    const { name, email, password, role, status } = req.body;

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.render('admin/add-user', {
        user: { name: req.session.userName, email: req.session.userEmail, role: req.session.userRole },
        error: 'User with this email already exists'
      });
    }

    const newUser = new User({ name, email, password, role, status });
    await newUser.save();

    res.redirect('/admin/users?success=User created successfully');
  } catch (error) {
    console.error('Create user error:', error);
    res.render('admin/add-user', {
      user: { name: req.session.userName, email: req.session.userEmail, role: req.session.userRole },
      error: 'Failed to create user'
    });
  }
});

// Delete user
router.post('/users/delete/:id', isAuthenticated, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/admin/users?success=User deleted successfully');
  } catch (error) {
    console.error('Delete user error:', error);
    res.redirect('/admin/users?error=Failed to delete user');
  }
});

// ============================================
// PRODUCT MANAGEMENT ROUTES
// ============================================

// List all products
router.get('/products', isAuthenticated, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render('admin/products', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      products,
      success: req.query.success,
      error: req.query.error
    });
  } catch (error) {
    console.error('Products list error:', error);
    res.redirect('/admin/dashboard');
  }
});

// Add product
router.post('/products/add', isAuthenticated, async (req, res) => {
  try {
    const { name, description, category, price, status, featured } = req.body;
    const newProduct = new Product({
      name,
      description,
      category,
      price: price || 0,
      status,
      featured: featured === 'on'
    });
    await newProduct.save();
    res.redirect('/admin/products?success=Product added successfully');
  } catch (error) {
    console.error('Add product error:', error);
    res.redirect('/admin/products?error=Failed to add product');
  }
});

// Delete product
router.post('/products/delete/:id', isAuthenticated, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/admin/products?success=Product deleted successfully');
  } catch (error) {
    console.error('Delete product error:', error);
    res.redirect('/admin/products?error=Failed to delete product');
  }
});

// ============================================
// LEADS MANAGEMENT ROUTES
// ============================================

// List all leads
router.get('/leads-list', isAuthenticated, async (req, res) => {
  try {
    const leads = await Lead.find().populate('assignedTo').sort({ createdAt: -1 });
    res.render('admin/leads-list', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      leads,
      success: req.query.success,
      error: req.query.error
    });
  } catch (error) {
    console.error('Leads list error:', error);
    res.redirect('/admin/dashboard');
  }
});

// Add lead
router.post('/leads/add', isAuthenticated, async (req, res) => {
  try {
    const { name, email, phone, company, source, status, notes } = req.body;
    const newLead = new Lead({ name, email, phone, company, source, status, notes });
    await newLead.save();
    res.redirect('/admin/leads-list?success=Lead added successfully');
  } catch (error) {
    console.error('Add lead error:', error);
    res.redirect('/admin/leads-list?error=Failed to add lead');
  }
});

// Delete lead
router.post('/leads/delete/:id', isAuthenticated, async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.redirect('/admin/leads-list?success=Lead deleted successfully');
  } catch (error) {
    console.error('Delete lead error:', error);
    res.redirect('/admin/leads-list?error=Failed to delete lead');
  }
});

// ============================================
// EXPENSE MANAGEMENT ROUTES
// ============================================

// List all expenses
router.get('/expenses', isAuthenticated, async (req, res) => {
  try {
    const expenses = await Expense.find().populate('paidBy').sort({ date: -1 });
    const totalExpenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.render('admin/expenses', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      expenses,
      totalExpenses: totalExpenses[0]?.total || 0,
      success: req.query.success,
      error: req.query.error
    });
  } catch (error) {
    console.error('Expenses list error:', error);
    res.redirect('/admin/dashboard');
  }
});

// Add expense
router.post('/expenses/add', isAuthenticated, async (req, res) => {
  try {
    const { title, amount, category, date, description, status } = req.body;
    const newExpense = new Expense({
      title,
      amount,
      category,
      date: date || Date.now(),
      description,
      status,
      paidBy: req.session.userId
    });
    await newExpense.save();
    res.redirect('/admin/expenses?success=Expense added successfully');
  } catch (error) {
    console.error('Add expense error:', error);
    res.redirect('/admin/expenses?error=Failed to add expense');
  }
});

// Delete expense
router.post('/expenses/delete/:id', isAuthenticated, async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.redirect('/admin/expenses?success=Expense deleted successfully');
  } catch (error) {
    console.error('Delete expense error:', error);
    res.redirect('/admin/expenses?error=Failed to delete expense');
  }
});

// ============================================
// OTHER ADMIN PAGES
// ============================================

const otherPages = ['projects', 'quotations', 'invoices', 'salary', 'settings', 'notifications'];

otherPages.forEach(page => {
  router.get(`/${page}`, isAuthenticated, (req, res) => {
    res.render(`admin/${page}`, {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      }
    });
  });
});

export default router;
