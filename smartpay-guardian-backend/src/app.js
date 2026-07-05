// SmartPay Guardian - Express Application bootstrapping

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

import apiRouter from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { NotFoundError } from './utils/errors.js';

const app = express();

// 1. Security Headers Configuration
app.use(helmet());

// 2. Cross Origin Resource Sharing (CORS) filter
app.use(cors({
  origin: '*', // Adjust matching frontend url in production
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 3. Rate Limiter configurations
const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
  max: Number(process.env.RATE_LIMIT_MAX) || 100,
  message: 'Too many requests from this IP terminal. Please wait 15 minutes.'
});
app.use('/api', limiter);

// 4. HTTP Request logging configurations
app.use(morgan('dev'));

// 5. Body parser configurations
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 6. Swagger API Documentation Setup
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SmartPay Guardian API Documentation',
      version: '1.0.0',
      description: 'API services for SmartPay Guardian - AI Intent Aware Payment Protection System.'
    },
    servers: [
      {
        url: 'http://localhost:5000/api',
        description: 'Local Development Server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// 7. Route bindings
app.use('/api', apiRouter);

// 8. 404 Undefined routes handler
app.use((req, res, next) => {
  next(new NotFoundError(`Resource path ${req.originalUrl} not found.`));
});

// 9. Global Error handler mapping
app.use(errorHandler);

export default app;
