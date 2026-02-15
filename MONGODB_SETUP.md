# 🗄️ MongoDB Setup Guide for Arihant

## Choose Your MongoDB Option

You have **3 options** for MongoDB. Choose the easiest for you:

---

## Option 1: MongoDB Atlas (Cloud - RECOMMENDED for Beginners) ⭐

**Pros**: No installation, FREE, works everywhere, automatic backups  
**Cons**: Requires internet connection

### Setup Steps (5 minutes):

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Click "Try Free"
   - Sign up (email or Google)

2. **Create Cluster**
   - Choose "M0 Sandbox" (FREE forever)
   - Select cloud provider: AWS
   - Select region: Closest to you
   - Click "Create Cluster"
   - Wait 3-5 minutes

3. **Create Database User**
   - Click "Database Access" (left sidebar)
   - Click "Add New Database User"
   - Username: `arihant`
   - Password: `arihant123` (or your choice)
   - User Privileges: "Read and write to any database"
   - Click "Add User"

4. **Whitelist IP Address**
   - Click "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - IP: `0.0.0.0/0`
   - Click "Confirm"

5. **Get Connection String**
   - Click "Database" (left sidebar)
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string:
   ```
   mongodb+srv://arihant:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

6. **Update .env File**
   - Open `.env` in your project
   - Replace the password in connection string
   - Example:
   ```env
   MONGODB_URI=mongodb+srv://arihant:arihant123@cluster0.xxxxx.mongodb.net/arihant_heritage?retryWrites=true&w=majority
   ```

7. **Test Connection**
   ```bash
   npm run seed
   ```
   Should see: "✅ Connected to MongoDB"

**✅ Done! Your cloud database is ready!**

---

## Option 2: Local MongoDB (For Development)

**Pros**: Fast, works offline, free  
**Cons**: Requires installation

### Windows Installation:

1. **Download MongoDB**
   - Go to: https://www.mongodb.com/try/download/community
   - Version: Latest
   - Platform: Windows
   - Package: MSI
   - Click "Download"

2. **Install MongoDB**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - **Important**: Check "Install MongoDB as a Service"
   - **Important**: Check "Install MongoDB Compass" (optional but useful)
   - Click "Install"
   - Wait 5-10 minutes

3. **Verify Installation**
   - Open Command Prompt
   - Type: `mongosh`
   - Should see: "Connected to MongoDB"
   - Type: `exit` to quit

4. **Update .env File**
   ```env
   MONGODB_URI=mongodb://localhost:27017/arihant_heritage
   ```

5. **Test Connection**
   ```bash
   npm run seed
   ```

**✅ Done! Local MongoDB is ready!**

### Mac Installation:

1. **Install Homebrew** (if not installed)
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. **Install MongoDB**
   ```bash
   brew tap mongodb/brew
   brew install mongodb-community@7.0
   ```

3. **Start MongoDB**
   ```bash
   brew services start mongodb-community@7.0
   ```

4. **Verify Installation**
   ```bash
   mongosh
   # Should connect successfully
   exit
   ```

5. **Update .env File**
   ```env
   MONGODB_URI=mongodb://localhost:27017/arihant_heritage
   ```

6. **Test Connection**
   ```bash
   npm run seed
   ```

**✅ Done! Local MongoDB is ready!**

### Linux (Ubuntu) Installation:

1. **Import MongoDB Key**
   ```bash
   curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
   ```

2. **Add MongoDB Repository**
   ```bash
   echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
   ```

3. **Install MongoDB**
   ```bash
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   ```

4. **Start MongoDB**
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

5. **Verify Installation**
   ```bash
   mongosh
   # Should connect successfully
   exit
   ```

6. **Update .env File**
   ```env
   MONGODB_URI=mongodb://localhost:27017/arihant_heritage
   ```

7. **Test Connection**
   ```bash
   npm run seed
   ```

**✅ Done! Local MongoDB is ready!**

---

## Option 3: Docker (For Advanced Users)

**Pros**: Isolated, reproducible, easy cleanup  
**Cons**: Requires Docker knowledge

### Setup Steps:

1. **Install Docker Desktop**
   - Download: https://www.docker.com/products/docker-desktop

2. **Run MongoDB Container**
   ```bash
   docker run -d \
     --name mongodb \
     -p 27017:27017 \
     -e MONGO_INITDB_ROOT_USERNAME=admin \
     -e MONGO_INITDB_ROOT_PASSWORD=password \
     mongo:latest
   ```

3. **Update .env File**
   ```env
   MONGODB_URI=mongodb://admin:password@localhost:27017/arihant_heritage?authSource=admin
   ```

4. **Test Connection**
   ```bash
   npm run seed
   ```

**✅ Done! Docker MongoDB is ready!**

---

## Comparison Table

| Feature | Atlas (Cloud) | Local Install | Docker |
|---------|---------------|---------------|---------|
| Setup Time | 5 min | 10-15 min | 5 min |
| Requires Internet | Yes | No | No |
| Cost | FREE | FREE | FREE |
| Performance | Good | Excellent | Excellent |
| Accessibility | Everywhere | Local only | Local only |
| Best For | Beginners, Production | Development | Advanced users |

---

## Verify Your Setup

After choosing an option, verify everything works:

### 1. Check Connection
```bash
npm run seed
```

Should see:
```
🌱 Starting database seeding...
✅ Connected to MongoDB
✅ Created user: admin@arihant.com
✅ Created user: manager@arihant.com
✅ Created user: user@arihant.com
✅ Database seeding completed!
```

### 2. Start Server
```bash
npm start
```

Should see:
```
✅ Connected to MongoDB
🚀 Arihant Heritage Server
Server running on: http://localhost:3000
```

### 3. Test Login
- Go to: http://localhost:3000/admin/login
- Email: `admin@arihant.com`
- Password: `admin123`
- Should redirect to dashboard

---

## Troubleshooting

### Problem: "MongoNetworkError: connect ECONNREFUSED"

**Cause**: MongoDB is not running

**Solution**:

**Atlas**: Check internet connection, verify connection string

**Local Windows**: 
- Press `Win + R` → type `services.msc`
- Find "MongoDB Server"
- Right-click → Start

**Local Mac**:
```bash
brew services start mongodb-community
```

**Local Linux**:
```bash
sudo systemctl start mongod
```

**Docker**:
```bash
docker start mongodb
```

---

### Problem: "MongoServerError: Authentication failed"

**Cause**: Wrong username/password in connection string

**Solution**:
- Check `.env` file
- Verify username and password match
- For Atlas: Make sure password in connection string matches database user password
- For Local: Use `mongodb://localhost:27017/arihant_heritage` (no auth needed)

---

### Problem: "MongooseServerSelectionError: connect ETIMEDOUT"

**Cause**: Can't reach MongoDB Atlas (network/firewall issue)

**Solution**:
1. Check internet connection
2. Verify IP whitelist in Atlas
3. Try allowing all IPs: `0.0.0.0/0`
4. Disable VPN temporarily
5. Check firewall settings

---

### Problem: Seeds fail but connection works

**Cause**: Database permission issue

**Solution**:
1. For Atlas: Check user has "Read and write to any database" permission
2. For Local: No issue (you have full access)
3. Try creating database manually first:
   ```bash
   mongosh
   use arihant_heritage
   exit
   ```

---

## MongoDB Compass (GUI Tool) - Optional

**What is it?** Visual interface for MongoDB (like phpMyAdmin for MySQL)

**Download**: https://www.mongodb.com/try/download/compass

**How to use**:

1. **Open MongoDB Compass**

2. **Connect**:
   - **Atlas**: Paste your connection string
   - **Local**: `mongodb://localhost:27017`

3. **View Database**:
   - Click on `arihant_heritage` database
   - See collections: `users`, `contacts`, `sessions`

4. **Query Data**:
   - Click on `users` collection
   - See all user documents
   - Filter: `{ "role": "admin" }`

5. **Edit Documents**:
   - Click on any document
   - Modify fields
   - Save changes

---

## Quick Reference

### Connection Strings:

**Atlas (Cloud)**:
```
mongodb+srv://username:password@cluster.mongodb.net/arihant_heritage
```

**Local**:
```
mongodb://localhost:27017/arihant_heritage
```

**Docker**:
```
mongodb://admin:password@localhost:27017/arihant_heritage?authSource=admin
```

### Common Commands:

```bash
# Connect to MongoDB shell
mongosh

# Use database
use arihant_heritage

# Show collections
show collections

# Find all users
db.users.find()

# Count documents
db.users.countDocuments()

# Find specific user
db.users.findOne({ email: "admin@arihant.com" })

# Delete all users (careful!)
db.users.deleteMany({})

# Exit shell
exit
```

---

## Summary

**✅ Easiest**: MongoDB Atlas (Cloud) - 5 minutes, no installation  
**✅ Fastest**: Local MongoDB - Best for development  
**✅ Most Flexible**: Docker - For advanced users  

**All options are FREE and work perfectly with Arihant!**

Choose one, follow the guide, and you're ready to go! 🚀
