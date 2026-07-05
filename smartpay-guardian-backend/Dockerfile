# Node.js Base Image
FROM node:20-alpine

# Set Working Directory
WORKDIR /usr/src/app

# Copy package config
COPY package*.json ./

# Install Dependencies
RUN npm install --only=production

# Copy application assets
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Expose port
EXPOSE 5000

# Start command
CMD ["npm", "start"]
