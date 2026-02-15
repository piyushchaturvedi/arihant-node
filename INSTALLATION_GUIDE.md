# 🚀 Quick Installation Guide - MongoDB Version

## ⚡ Super Quick Start (5 Steps)

### 1️⃣ Install Node.js
Download from: https://nodejs.org/
- Choose LTS version
- Verify: `node --version`

### 2️⃣ Install MongoDB

**Option A: Local MongoDB (Recommended for Development)**

**Windows:**
1. Download: https://www.mongodb.com/try/download/community
2. Run installer
3. Install as Windows Service (check the option)
4. MongoDB starts automatically

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu/Debian):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud - FREE)**
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create FREE cluster (M0)
4. Create database user
5. Whitelist IP (or allow from anywhere: 0.0.0.0/0)
6. Get connection string
7. Update `.env` with connection string

### 3️⃣ Extract & Navigate
```bash
cd arihant
```

### 4️⃣ Install Dependencies
```bash
npm install
```
Wait 1-2 minutes for installation.

### 5️⃣ Seed Database
```bash
npm run seed
```
You should see:
```
✅ Connected to MongoDB
✅ Created user: admin@arihant.com
✅ Database seeding completed!
```

### 6️⃣ Start Server
```bash
npm start
```
You should see:
```
🚀 Arihant Heritage Server
Server running on: http://localhost:3000
Admin Panel: http://localhost:3000/admin/login
```

### 7️⃣ Login!
Open browser: http://localhost:3000/admin/login

**Credentials:**
- Email: `admin@arihant.com`
- Password: `admin123`

---

## 🎯 What You Get

✅ **Working Admin Login** - Full authentication system  
✅ **Working Dashboard** - Professional control panel  
✅ **Working Contact Form** - With email & database  
✅ **MongoDB Database** - NoSQL with Mongoose  
✅ **All Designs** - Frontend + Admin preserved  

---

## 🗄️ Database Options Explained

### Local MongoDB (Default)
**Pros:**
- ✅ Free forever
- ✅ Fast (localhost)
- ✅ No internet needed
- ✅ Full control

**Cons:**
- ❌ Need to install software
- ❌ Not accessible online

**Connection:**
```env
MONGODB_URI=mongodb://localhost:27017/arihant_heritage
```

### MongoDB Atlas (Cloud)
**Pros:**
- ✅ Free tier available (512MB)
- ✅ Accessible from anywhere
- ✅ Automatic backups
- ✅ No local installation

**Cons:**
- ❌ Requires internet
- ❌ Slower than local

**Connection:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/arihant_heritage
```

---

## 🔍 Verify Installation

### Check MongoDB is Running

**Windows:**
1. Press `Win + R`
2. Type `services.msc`
3. Look for "MongoDB Server"
4. Status should be "Running"

**Mac:**
```bash
brew services list
# mongodb-community should show "started"
```

**Linux:**
```bash
sudo systemctl status mongod
# Should show "active (running)"
```

### Test MongoDB Connection
```bash
# Open MongoDB shell
mongosh

# You should see connection message
# Type 'exit' to quit
```

---

## 📧 Email Configuration (Optional)

Contact form works WITHOUT email, but to enable notifications:

### 1. Get Gmail App Password
1. Go to: https://myaccount.google.com/security
2. Enable "2-Step Verification"
3. Go to: https://myaccount.google.com/apppasswords
4. Select app: "Mail"
5. Select device: "Other" (type "Arihant")
6. Copy the 16-character password

### 2. Update .env
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop  # Use App Password, not regular password
EMAIL_FROM=noreply@arihant.com
EMAIL_TO=admin@arihant.com
```

---

## ❌ Troubleshooting

### Problem: "MongoNetworkError" or "ECONNREFUSED"
**Solution:**
1. MongoDB is not running
2. Start MongoDB:
   - Windows: Services → Start "MongoDB Server"
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

### Problem: "npm command not found"
**Solution:**
1. Node.js not installed
2. Download from: https://nodejs.org/
3. Restart terminal after installation

### Problem: Can't login
**Solution:**
1. Run: `npm run seed`
2. Use exact credentials:
   - Email: `admin@arihant.com` (all lowercase)
   - Password: `admin123`
3. Clear browser cookies

### Problem: Port 3000 in use
**Solution:**
1. Change port in `.env`:
   ```env
   PORT=3001
   ```
2. Access: http://localhost:3001

### Problem: "bcrypt" error during npm install
**Solution:**
```bash
npm install --force
```
Or install build tools:
- Windows: `npm install --global windows-build-tools`
- Mac: Xcode Command Line Tools
- Linux: `sudo apt-get install build-essential`

---

## 🎓 MongoDB Basics for Beginners

### What is MongoDB?
- NoSQL database (not SQL like MySQL)
- Stores data as documents (like JSON)
- No tables, just collections
- Flexible schema (can add fields anytime)

### Collections in Arihant App:
1. **users** - Admin accounts
2. **contacts** - Contact form submissions
3. **sessions** - Login sessions

### View Your Data:

**Option 1: MongoDB Compass (GUI)**
1. Download: https://www.mongodb.com/products/compass
2. Connect: `mongodb://localhost:27017`
3. Browse database: `arihant_heritage`

**Option 2: MongoDB Shell**
```bash
mongosh
use arihant_heritage
db.users.find()  # Show all users
db.contacts.find()  # Show all contacts
```

---

## 📦 File Structure

```
arihant/
├── app.js              # Main server
├── .env                # Configuration (UPDATE THIS!)
├── package.json        # Dependencies
├── data/seeds.js       # Creates test data
├── models/             # Database models
├── routes/             # URL routes
├── views/              # HTML templates
└── public/             # CSS, images, JS
```

---

## 🎯 Quick Commands

```bash
# Install everything
npm install

# Create database & users
npm run seed

# Start server
npm start

# Start with auto-reload
npm run dev

# Stop server
Ctrl + C

# Check MongoDB status (Mac/Linux)
mongosh --eval "db.adminCommand('ping')"
```

---

## ✅ Success Checklist

- [ ] Node.js installed (`node --version` works)
- [ ] MongoDB installed and running
- [ ] Extracted `arihant` folder
- [ ] Ran `npm install` successfully
- [ ] Configured `.env` (MongoDB URI)
- [ ] Ran `npm run seed` successfully
- [ ] Server starts with `npm start`
- [ ] Can open http://localhost:3000
- [ ] Can login with admin@arihant.com / admin123
- [ ] Contact form submits successfully

---

## 🎉 You're Done!

**Admin Panel**: http://localhost:3000/admin/login  
**Email**: admin@arihant.com  
**Password**: admin123  

**🎊 Enjoy your MongoDB-powered Arihant application!**
