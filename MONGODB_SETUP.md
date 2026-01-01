# MongoDB Setup Instructions

## Option 1: Local MongoDB (Recommended for Development)

### Install MongoDB
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install mongodb

# macOS
brew install mongodb-community

# Windows
Download from https://www.mongodb.com/try/download/community
```

### Start MongoDB
```bash
# Ubuntu/Linux
sudo systemctl start mongodb

# macOS
brew services start mongodb-community

# Windows
Start MongoDB service from Services
```

### Verify Connection
```bash
mongo
# Should connect to MongoDB shell
```

## Option 2: MongoDB Atlas (Cloud - Free Tier)

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create free account
3. Create cluster (free tier)
4. Get connection string
5. Update `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/autocare
```

## Option 3: Docker MongoDB
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Database Structure

The app will automatically create these collections:
- `services` - Car services data
- `teams` - Team member profiles  
- `galleries` - Image gallery
- `faqs` - Frequently asked questions
- `brands` - Car brand information
- `contacts` - Contact information

## Benefits of MongoDB Integration

✅ **Persistent Data** - Data survives server restarts
✅ **Scalable** - Handle thousands of records
✅ **Flexible Schema** - Easy to add new fields
✅ **Production Ready** - Used by major applications
✅ **Free Hosting** - MongoDB Atlas free tier available

## Start the Application

1. **Start MongoDB** (if local)
2. **Start Backend**: `cd backend && npm start`
3. **Start Frontend**: `npm start`

Data is now permanently stored in MongoDB!