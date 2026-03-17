# Use standard Node.js image because Playwright doesn't work well on Alpine
FROM node:20

# Create app directory
WORKDIR /usr/src/app

# Install dependencies first (for better caching)
COPY package*.json ./
RUN npm install
# Install Playwright browsers and OS dependencies
RUN npx playwright install --with-deps firefox chromium

# Install PM2 globally
RUN npm install pm2 -g

# Copy app source
COPY . .

# Expose the port (default 5000)
EXPOSE 5000

# Start command with PM2
CMD ["pm2-runtime", "start", "ecosystem.config.js"]
