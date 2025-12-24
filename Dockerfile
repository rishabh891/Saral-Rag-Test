# Use Node.js 20 LTS as the base image
FROM node:20-slim

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies including devDependencies for build
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application (TypeScript to JavaScript)
RUN npm run build

# Remove development dependencies to keep the image small
RUN npm prune --production

# Expose the port (though as a background worker, this might not be strictly necessary, 
# Cloud Run requires a listening port by default)
EXPOSE 8080

# Set environment variable for the port
ENV PORT 8080

# Start the application
CMD ["npm", "start"]
