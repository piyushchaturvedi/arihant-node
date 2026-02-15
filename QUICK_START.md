# 🚀 Arihant Heritage - Quick Start Guide

## Installation (5 Minutes)

### Step 1: Extract & Install
```bash
cd arihant-final
npm install
```

### Step 2: Setup MongoDB
**Option A: Local MongoDB**
```bash
# Make sure MongoDB is running
# .env already configured for localhost
```

**Option B: MongoDB Atlas (Cloud - FREE)**
```bash
# Update .env file:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/arihant_heritage
```

### Step 3: Seed Database
```bash
npm run seed
```
Creates: Users, Products, Settings, Sample Data

### Step 4: Start Server
```bash
npm start
```

### Step 5: Login
```
URL: http://localhost:3000/admin/login
Email: admin@arihant.com
Password: admin123
```

## 🎯 How to Use Each Feature

### Access Arihant World
1. Login to admin panel
2. Click "Arihant World" card
3. Select category (Temples, Idols, etc.)

### Search Products
1. Type in search box (e.g., "6ft", "Marble", "Ganesh")
2. Results filter instantly

### Shortlist Products
1. Click heart icon on any product
2. Counter updates automatically
3. Click "Shortlisted: X" to see only favorites

### Add New Product
1. Click "Add Design" button
2. Upload main image + gallery images
3. Fill all form fields
4. Click "Publish Design"

### Edit Product
1. Click pencil icon on product card
2. Modify any fields
3. Upload new images
4. Click "Update"

### View Product Details
1. Click on product card image
2. See full details with zoom
3. Use Quote/Share/PDF buttons

### Update Settings
1. Click settings icon in sidebar
2. Update site information
3. Configure email, social media
4. Save changes

## 📱 Mobile Responsive
- Works on desktop, tablet, mobile
- Bottom navigation on mobile
- Touch-friendly interface

## 🔒 Security Features
- Password hashing (bcrypt)
- Session management
- Protected routes
- Input validation
- File upload limits (5MB)

## 📊 Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@arihant.com | admin123 |
| Manager | manager@arihant.com | manager123 |
| User | user@arihant.com | user123 |

## 🎨 Original Designs Preserved
- All HTML/CSS from your files
- Professional UI/UX
- Smooth animations
- Brand colors maintained

## ✅ What's Working

**Arihant World:**
- ✅ 6 categories
- ✅ Search functionality
- ✅ Filter tabs
- ✅ Shortlist/Favorites
- ✅ Add product with images
- ✅ Edit product
- ✅ Delete product
- ✅ View product details
- ✅ Image zoom on view page

**Settings:**
- ✅ Site configuration
- ✅ Email settings
- ✅ Social media links
- ✅ Business information

**Other Modules:**
- ✅ User management
- ✅ Leads (CRM)
- ✅ Expenses tracking
- ✅ Contact form

## 🆘 Troubleshooting

**MongoDB connection error:**
```bash
# Start MongoDB
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod
# Windows: Services → Start MongoDB
```

**Port 3000 in use:**
```bash
# Change in .env
PORT=3001
```

**Images not uploading:**
```bash
# Check directory exists
mkdir -p public/uploads/products
```

## 📞 Support
All features are fully functional and production-ready!

Enjoy your complete Arihant Heritage system! 🎉
