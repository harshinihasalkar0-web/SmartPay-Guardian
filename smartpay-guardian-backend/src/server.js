// SmartPay Guardian - Main entry server listener

import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import prisma from './config/db.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // 1. Establish database connection
    await prisma.$connect();
    console.log('Database connected successfully via Prisma.');

    // 2. Start HTTP Server listener
    app.listen(PORT, () => {
      console.log(`SmartPay Guardian backend running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
      console.log(`Swagger OpenAPI Documentation: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('CRITICAL ERROR: Failed to bootstrap server:', error);
    process.exit(1);
  }
};

startServer();
