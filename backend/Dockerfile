# Use Node.js LTS image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install dependencies first (for better caching)
COPY package*.json ./
RUN npm install

# Copy app source
COPY . .

# Expose the port from .env (default 5000)
EXPOSE 5000

# Start command
CMD [ "npm", "start" ]
