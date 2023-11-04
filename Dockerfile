# Stage 1: Build the Angular application
FROM node:18.18-alpine3.17 AS build-stage

# Set the build argument for environment, with a default value
ARG build_env=production

# Set the working directory in the Docker image
WORKDIR /app

# Copy package.json and package-lock.json to work directory
COPY package*.json ./

# Install all dependencies, including 'devDependencies' for building
RUN npm install

# Copy the rest of the source code
COPY . .

# Build the Angular application
RUN npm run ng build -- --configuration=$build_env

# Stage 2: Serve the app using Nginx
FROM nginx:1.25.3 AS runtime-stage

# Copy the build output from the previous stage to the Nginx folder
COPY --from=build-stage /app/dist/* /usr/share/nginx/html

# Copy the Nginx configuration
COPY /nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 for the web server
EXPOSE 80

# When the container starts, Nginx will start as well
CMD ["nginx", "-g", "daemon off;"]
