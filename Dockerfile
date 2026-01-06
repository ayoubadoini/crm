FROM php:8.2-fpm

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    curl \
    git \
    zip \
    unzip \
    sqlite3 \
    libsqlite3-dev \
    libpq-dev \
    mariadb-client-compat \
    && docker-php-ext-install pdo pdo_mysql pdo_sqlite pgsql pdo_pgsql \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install Node.js and npm
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash - && \
    apt-get install -y nodejs && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Install Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Copy application files
COPY . /app

# Create required directories and set permissions before composer install
RUN mkdir -p /app/bootstrap/cache /app/storage && \
    chmod -R 755 /app/bootstrap /app/storage

# Create .env file from .env.example
RUN cp /app/.env.example /app/.env && \
    sed -i 's/^APP_CIPHER=.*/APP_CIPHER=AES-256-CBC/' /app/.env && \
    sed -i 's/^CACHE_DRIVER=.*/CACHE_DRIVER=file/' /app/.env

# Generate a valid APP_KEY for the build process
RUN cd /app && php artisan key:generate --no-interaction || true

# Install PHP dependencies (skip scripts first to avoid artisan errors)
RUN composer install --no-interaction --optimize-autoloader --no-dev --no-scripts

# Now run the post-install scripts
RUN composer run-script post-autoload-dump || true

# Set proper permissions for www-data user
RUN chown -R www-data:www-data /app/storage /app/bootstrap/cache && \
    chmod -R 775 /app/storage /app/bootstrap/cache

# Expose port
EXPOSE 8000

CMD ["php-fpm"]
