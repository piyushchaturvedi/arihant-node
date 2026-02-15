import express from 'express';
import Product from '../models/Product.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.session.userId) {
    next();
  } else {
    res.redirect('/admin/login');
  }
};

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../public/uploads/products/'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png|gif|webp/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed!'));
  }
});

// ============================================
// ARIHANT WORLD MAIN PAGE
// ============================================

router.get('/', isAuthenticated, async (req, res) => {
  try {
    console.log("Test Piyush")
    const { tab = 'temples', search = '', favorite = '' } = req.query;
    
    let query = { category: tab };
    
    // Apply search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Apply favorite filter
    if (favorite === 'true') {
      query.isFavorite = true;
    }
    
    const products = await Product.find(query).sort({ createdAt: -1 });
    
    // Get counts for each category
    const counts = {
      temples: await Product.countDocuments({ category: 'temples' }),
      idols: await Product.countDocuments({ category: 'idols' }),
      renders: await Product.countDocuments({ category: 'renders' }),
      homedecor: await Product.countDocuments({ category: 'homedecor' }),
      modernarts: await Product.countDocuments({ category: 'modernarts' }),
      wallarts: await Product.countDocuments({ category: 'wallarts' })
    };
    
    res.render('admin/arihant-world-tab', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      products,
      currentTab: tab,
      searchQuery: search,
      favoriteFilter: favorite,
      counts,
      success: req.query.success,
      error: req.query.error
    });
  } catch (error) {
    console.error('Arihant World error:', error);
    res.redirect('/admin/dashboard');
  }
});

// ============================================
// ARIHANT WORLD MAIN PAGE
// ============================================

router.get('/aw-temples', isAuthenticated, async (req, res) => {
  try {
    console.log("Test Piyush")
    const { tab = 'temples', search = '', favorite = '' } = req.query;
    
    let query = { category: tab };
    
    // Apply search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Apply favorite filter
    if (favorite === 'true') {
      query.isFavorite = true;
    }
    
    const products = await Product.find(query).sort({ createdAt: -1 });
    
    // Get counts for each category
    const counts = {
      temples: await Product.countDocuments({ category: 'temples' }),
      idols: await Product.countDocuments({ category: 'idols' }),
      renders: await Product.countDocuments({ category: 'renders' }),
      homedecor: await Product.countDocuments({ category: 'homedecor' }),
      modernarts: await Product.countDocuments({ category: 'modernarts' }),
      wallarts: await Product.countDocuments({ category: 'wallarts' })
    };
    
    res.render('admin/aw-temples', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      products,
      currentTab: tab,
      searchQuery: search,
      favoriteFilter: favorite,
      counts,
      success: req.query.success,
      error: req.query.error
    });
  } catch (error) {
    console.error('Arihant World error:', error);
    res.redirect('/admin/dashboard');
  }
});

// ============================================
// ADD PRODUCT
// ============================================

router.get('/add', isAuthenticated, (req, res) => {
  res.render('admin/arihant-world-add', {
    user: {
      name: req.session.userName,
      email: req.session.userEmail,
      role: req.session.userRole
    },
    category: req.query.category || 'temples',
    error: null
  });
});

router.post('/add', isAuthenticated, upload.array('images', 10), async (req, res) => {
  try {
    const { name, description, category, subcategory, price, height, width, depth, material, tags, status, featured } = req.body;
    
    const images = req.files ? req.files.map(file => ({
      url: '/uploads/products/' + file.filename,
      filename: file.filename,
      isPrimary: false
    })) : [];
    
    if (images.length > 0) {
      images[0].isPrimary = true;
    }
    
    const product = new Product({
      name,
      description,
      category,
      subcategory,
      price: price || 0,
      dimensions: {
        height: height || 0,
        width: width || 0,
        depth: depth || 0,
        unit: 'ft'
      },
      material,
      images,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      status: status || 'active',
      featured: featured === 'on',
      createdBy: req.session.userId
    });
    
    await product.save();
    
    res.redirect(`/admin/arihant-world?tab=${category}&success=Product added successfully`);
  } catch (error) {
    console.error('Add product error:', error);
    res.render('admin/arihant-world-add', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      category: req.body.category || 'temples',
      error: 'Failed to add product: ' + error.message
    });
  }
});

// ============================================
// EDIT PRODUCT
// ============================================

router.get('/edit/:id', isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.redirect('/admin/arihant-world?error=Product not found');
    }
    
    res.render('admin/arihant-world-edit', {
      user: {
        name: req.session.userName,
        email: req.session.userEmail,
        role: req.session.userRole
      },
      product,
      error: null
    });
  } catch (error) {
    console.error('Edit product error:', error);
    res.redirect('/admin/arihant-world?error=Failed to load product');
  }
});

router.post('/edit/:id', isAuthenticated, upload.array('images', 10), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.redirect('/admin/arihant-world?error=Product not found');
    }
    
    const { name, description, category, subcategory, price, height, width, depth, material, tags, status, featured } = req.body;
    
    product.name = name;
    product.description = description;
    product.category = category;
    product.subcategory = subcategory;
    product.price = price || 0;
    product.dimensions = {
      height: height || 0,
      width: width || 0,
      depth: depth || 0,
      unit: 'ft'
    };
    product.material = material;
    product.tags = tags ? tags.split(',').map(tag => tag.trim()) : [];
    product.status = status || 'active';
    product.featured = featured === 'on';
    
    // Add new images if uploaded
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: '/uploads/products/' + file.filename,
        filename: file.filename,
        isPrimary: false
      }));
      product.images.push(...newImages);
    }
    
    // Set first image as primary if no primary exists
    if (product.images.length > 0 && !product.images.some(img => img.isPrimary)) {
      product.images[0].isPrimary = true;
    }
    
    await product.save();
    
    res.redirect(`/admin/arihant-world?tab=${category}&success=Product updated successfully`);
  } catch (error) {
    console.error('Update product error:', error);
    res.redirect(`/admin/arihant-world/edit/${req.params.id}?error=Failed to update product`);
  }
});

// ============================================
// DELETE PRODUCT
// ============================================

router.post('/delete/:id', isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.redirect('/admin/arihant-world?error=Product not found');
    }
    
    const category = product.category;
    await Product.findByIdAndDelete(req.params.id);
    
    res.redirect(`/admin/arihant-world?tab=${category}&success=Product deleted successfully`);
  } catch (error) {
    console.error('Delete product error:', error);
    res.redirect('/admin/arihant-world?error=Failed to delete product');
  }
});

// ============================================
// TOGGLE FAVORITE
// ============================================

router.post('/toggle-favorite/:id', isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.json({ success: false, message: 'Product not found' });
    }
    
    product.isFavorite = !product.isFavorite;
    await product.save();
    
    res.json({ success: true, isFavorite: product.isFavorite });
  } catch (error) {
    console.error('Toggle favorite error:', error);
    res.json({ success: false, message: 'Failed to toggle favorite' });
  }
});

// ============================================
// DELETE IMAGE
// ============================================

router.post('/delete-image/:id/:imageId', isAuthenticated, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.json({ success: false, message: 'Product not found' });
    }
    
    product.images = product.images.filter(img => img._id.toString() !== req.params.imageId);
    
    // Set first image as primary if primary was deleted
    if (product.images.length > 0 && !product.images.some(img => img.isPrimary)) {
      product.images[0].isPrimary = true;
    }
    
    await product.save();
    
    res.json({ success: true });
  } catch (error) {
    console.error('Delete image error:', error);
    res.json({ success: false, message: 'Failed to delete image' });
  }
});

export default router;
