FROM php:8.3-fpm

# Instalar dependencias y extensión PDO PostgreSQL
RUN apt-get update && apt-get install -y \
    libpq-dev \
    && docker-php-ext-configure pgsql -with-pgsql \
    && docker-php-ext-install pdo pdo_pgsql pgsql \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Instalar wget para healthcheck
RUN apt-get update && apt-get install -y wget \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

WORKDIR /var/www/html
