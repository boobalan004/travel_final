require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 5000;

// Get local IP address
function getLocalIPAddress() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

const LOCAL_IP = getLocalIPAddress();

// Middleware
app.use(cors({
  origin: function(origin, callback) {
    // Allow all origins in development - mobile apps often don't send origin header
    if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
      return callback(null, true);
    }
    
    // Whitelist for production
    const whitelist = [
      'http://localhost:3000',
      `http://${LOCAL_IP}:3000`,
      'http://192.168.29.167:3000',
      'http://192.168.29.167:5000',
      process.env.FRONTEND_URL
    ].filter(Boolean);
    
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public folder
const path = require('path');
app.use('/images', express.static(path.join(__dirname, '../myapp/public/images')));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/travel-app';
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);
    console.log('⚠ Continuing without database (using fallback mode)');
  }
};

connectDB();

// Import routes
const homeRoutes = require('./routes/home');
const destinationsRoutes = require('./routes/destinations');
const hotelsRoutes = require('./routes/hotels');
const flightsRoutes = require('./routes/flights');
const bookingsRoutes = require('./routes/bookings');
const authRoutes = require('./routes/auth');
const ipconfigRoutes = require('./routes/ipconfig');
const imagesRoutes = require('./routes/images');

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'Backend is running', 
    timestamp: new Date(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Route endpoints
app.use('/api/home', homeRoutes);
app.use('/api/destinations', destinationsRoutes);
app.use('/api/hotels', hotelsRoutes);
app.use('/api/flights', flightsRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ipconfig', ipconfigRoutes);
app.use('/api/images', imagesRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start server with error handling for common issues (e.g. port already in use)
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n╔════════════════════════════════════════════════════════════╗`);
  console.log(`║        ✓ BACKEND SERVER IS RUNNING ON ALL INTERFACES       ║`);
  console.log(`╚════════════════════════════════════════════════════════════╝`);
  console.log(`\n📊 Server Configuration:`);
  console.log(`   Port: ${PORT}`);
  console.log(`   Bind: 0.0.0.0 (all network interfaces)`);
  console.log(`\n🔗 Access URLs:`);
  console.log(`   Local (PC):    http://localhost:${PORT}`);
  console.log(`   LAN (PC):      http://127.0.0.1:${PORT}`);
  console.log(`   Network:       http://${LOCAL_IP}:${PORT}`);
  console.log(`   Mobile (Same WiFi): http://${LOCAL_IP}:${PORT}`);
  console.log(`\n🌐 Frontend URLs:`);
  console.log(`   Local:         http://localhost:3000`);
  console.log(`   Mobile:        http://${LOCAL_IP}:3000`);
  console.log(`\n✅ CORS: Enabled for development (all origins allowed)`);
  console.log(`✅ JWT Authentication: Enabled`);
  console.log(`✅ Database: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Fallback Mode'}`);
  console.log(`\n💡 Test Backend: http://${LOCAL_IP}:${PORT}/api/health\n`);
});

// Handle server errors (EADDRINUSE etc.) gracefully
server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(`\n✗ Port ${PORT} is already in use.\n` +
      ` - Option A: stop the process currently using port ${PORT}\n` +
      ` - Option B: set a different port via environment variable, e.g. PORT=5001`);
    // Provide a helpful hint for Windows users
    console.error('Windows hint: run `netstat -ano | findstr :' + PORT + '` to find the PID, then `taskkill /PID <pid> /F`.');
    process.exit(1);
  }
  console.error('Server error:', err);
  process.exit(1);
});

// Graceful shutdown
const gracefulShutdown = async () => {
  console.log('\nReceived shutdown signal, closing server...');
  server.close(async (closeErr) => {
    if (closeErr) console.error('Error while closing server:', closeErr);
    try {
      await mongoose.disconnect();
      console.log('MongoDB disconnected');
    } catch (e) {
      console.error('Error disconnecting MongoDB:', e.message);
    }
    process.exit(0);
  });
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

