FROM node:20-alpine3.20

ENV DEBIAN_FRONTEND=noninteractive

RUN apk add --no-cache nginx
RUN rm -rf /var/www/html
#set working directory
WORKDIR /var/www/html

# Copy the application files into the container
COPY . /var/www/html
COPY nginx/default /etc/nginx/http.d/default.conf
# Install dependecies using yarn
RUN yarn install

# Build application using yarn
RUN yarn build

# Useful Port
EXPOSE 80
EXPOSE 443

# Run Command
CMD nginx -g 'daemon off;'
