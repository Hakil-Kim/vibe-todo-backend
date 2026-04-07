const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const todosRouter = require('./routers/todos');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the TODO Backend API',
    status: 'online',
    version: '1.0.0'
  });
});

app.use('/todos', todosRouter);

// Basic Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message
  });
});

// MongoDB Connection & Server Start
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('연결성공');

    // Start Server
    app.listen(PORT, () => {
      console.log(`
  🚀 Server is running on http://localhost:${PORT}
  Environment: ${process.env.NODE_ENV || 'development'}
      `);
    });
  })
  .catch((err) => {
    console.error('MongoDB 연결 오류:', err);
    process.exit(1); // Exit if DB connection fails
  });
