# Use Node.js LTS image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install dependencies first (for better caching)
COPY package*.json ./
RUN npm install
# Install PM2 globally
RUN npm install pm2 -g

# Copy app source
COPY . .

# Expose the port (default 5000)
EXPOSE 5000

# Start command with PM2
CMD ["pm2-runtime", "start", "ecosystem.config.js"]
