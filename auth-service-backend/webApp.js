require('dotenv').config();
const mongoose = require('mongoose');  // MongoDB connection tool

const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json()); // lets server read JSON

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('Backend is working!');
});


const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const tokenRoutes = require('./routes/token');
const errorHandler = require('./middleware/errorHandler');
const productRoutes = require('./routes/product.route');
const orderRoutes = require('./routes/orders');
// Serve static files from the uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));



app.use('/api', authRoutes);
app.use('/api', protectedRoutes);
app.use('/api', tokenRoutes);
app.use(errorHandler);
app.use('/api/products', productRoutes);

app.use('/api/orders', orderRoutes);

app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url}`);
  next();
});

// ✅ Serve React frontend in production


if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'frontend', 'build')));

    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, 'frontend', 'build', 'index.html'));
    });
}



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

