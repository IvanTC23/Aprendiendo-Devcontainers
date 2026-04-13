FROM php:7.4-apache
WORKDIR /var/www/html
COPY app/index.html /var/www/html/
