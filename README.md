# CRM Application

A modern web application built with Laravel 12, React 19, and Vite. This project uses a modular architecture with Inertia.js for seamless server-side and client-side integration.

## Tech Stack

- **Backend**: Laravel 12 (PHP 8.2+)
- **Frontend**: React 19 + Inertia.js + Tailwind CSS
- **Build Tool**: Vite 7
- **Database**: Laravel with migrations
- **Authentication**: Laravel Sanctum
- **Authorization**: Spatie Laravel Permission
- **Package Management**: Composer (PHP) + npm (Node.js)

## Prerequisites

Before you begin, ensure you have the following installed:

- **PHP** 8.2 or higher
- **Node.js** 18 or higher (with npm)
- **Composer** (latest version)
- **Git**
- A database server (MySQL, PostgreSQL, SQLite, etc.)

## Quick Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd crm
```

### 2. Automatic Setup (Recommended)

Run the setup command to install all dependencies and configure the application:

```bash
composer run setup
```

This command will:
- Install PHP dependencies via Composer
- Create `.env` file from `.env.example`
- Generate application key
- Run database migrations
- Install Node.js dependencies
- Build frontend assets

### 3. Manual Setup (Alternative)

If you prefer to set up manually:

```bash
# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Install Node.js dependencies
npm install

# Run database migrations
php artisan migrate

# Build frontend assets
npm run build
```

## Docker Setup (Alternative)

### Prerequisites

- **Docker** (latest version)
- **Docker Compose** (v2.0+)

### Build with Docker Compose

A shell script is provided to automate the Docker build process:

```bash
# Make the script executable
chmod +x build.sh

# Run the build script
./build.sh
```

The `build.sh` script will:
1. Build Docker images defined in `docker-compose.yml`
2. Start all containers (web, database, cache, etc.)
3. Install PHP dependencies (Composer)
4. Create `.env` file from `.env.example`
5. Generate application key
6. Run database migrations
7. Install Node.js dependencies
8. Build frontend assets

### Running Services with Docker Compose

```bash
# Start all services
docker compose up -d

# Stop all services
docker compose down

# View logs
docker compose logs -f

# Run artisan commands inside the container
docker compose exec app php artisan migrate

# Access the application shell
docker compose exec app sh
```

### Docker Development Environment

Once running:
- **Web Application**: http://localhost:8000
- **Database**: localhost:3306 (configured in `.env`)
- **Cache/Redis**: localhost:6379 (if configured)

To rebuild after changes:
```bash
docker compose up -d --build
```

## Development

### Start Development Servers (Local)

For local development without Docker, open two terminal windows:

**Terminal 1 - Frontend Assets (Vite)**
```bash
npm run dev
```
This watches for changes in JavaScript, CSS, and React components.

**Terminal 2 - Laravel Development Server**
```bash
php artisan serve
```
The application will be available at `http://localhost:8000`

### Building for Production

```bash
# Build optimized frontend assets
npm run build

# Run any pending migrations (if needed)
php artisan migrate
```

## Available Commands

### Composer Scripts

```bash
composer setup      # Complete setup (install, migrate, build)
composer dev        # Run development servers (both Laravel and Vite)
```

### npm Scripts

```bash
npm run dev         # Start Vite development server
npm run build       # Build assets for production
```

### Artisan Commands (Common)

```bash
php artisan serve               # Start development server (port 8000)
php artisan migrate             # Run database migrations
php artisan tinker              # Interactive shell
php artisan make:migration      # Create a new migration
php artisan make:model          # Create a new model
php artisan make:controller     # Create a new controller
php artisan test                # Run tests
```

## Project Structure

```
crm/
├── app/                    # Laravel application code
│   ├── Http/              # Controllers, Middleware, Requests
│   ├── Models/            # Eloquent models
│   └── Providers/         # Service providers
├── Modules/               # Modular features
│   ├── Administration/    # Admin module
│   ├── Crm/              # CRM module
│   └── Landing/          # Landing page module
├── resources/
│   ├── js/               # React components
│   │   ├── Components/   # Reusable React components
│   │   ├── Pages/        # Page components
│   │   ├── Layouts/      # Layout components
│   │   └── app.jsx       # Main app entry point
│   ├── css/              # Stylesheets
│   └── views/            # Blade templates
├── routes/                # API and web routes
├── database/
│   ├── migrations/        # Database migrations
│   ├── seeders/          # Database seeders
│   └── factories/        # Model factories
├── public/                # Public assets
├── storage/               # Logs, cache, sessions
├── tests/                 # PHPUnit tests
├── config/                # Configuration files
├── bootstrap/             # Framework bootstrap files
└── vite.config.js        # Vite configuration
```

## Database Configuration

1. Create a database for the application
2. Update `.env` file with database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=crm
DB_USERNAME=root
DB_PASSWORD=password
```

3. Run migrations:

```bash
php artisan migrate
```

## Environment Variables

Key environment variables in `.env`:

```env
APP_NAME="CRM"
APP_ENV=local
APP_KEY=base64:...
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=crm
DB_USERNAME=root
DB_PASSWORD=password

MAIL_DRIVER=log
```

## Module Architecture

This application uses [Laravel Modules](https://nwidart.com/laravel-modules/v12) for organizing features into separate modules:

- **Administration**: Admin panel and configuration
- **Crm**: Core CRM functionality
- **Landing**: Public landing page

Each module has its own:
- Routes
- Controllers
- Models/Migrations
- Views/Components
- Tests

## Authentication & Authorization

- User authentication via Laravel Sanctum
- Role-based access control via Spatie Laravel Permission
- User model in `app/Models/User.php`

## Testing

```bash
# Run all tests
php artisan test

# Run tests with coverage
php artisan test --coverage

# Run specific test file
php artisan test tests/Feature/ExampleTest.php
```

## Code Quality

```bash
# Format code with Laravel Pint
./vendor/bin/pint

# Run linter
./vendor/bin/pint --test
```

## Troubleshooting

### Docker Issues

#### Docker daemon not running
If you see: `Cannot connect to the Docker daemon at unix:///var/run/docker.sock`

**macOS:**
```bash
# Start Docker Desktop
open -a Docker

# Or if using Colima as the Docker backend
colima start
```

**Linux:**
```bash
sudo systemctl start docker
sudo systemctl status docker
```

#### Permission denied errors with Docker
```bash
# Add your user to the docker group (Linux)
sudo usermod -aG docker $USER
newgrp docker
```

#### Rebuild Docker containers
```bash
docker compose down
docker compose up -d --build
```

### Application Issues

### Issue: "No application key has been generated"
```bash
php artisan key:generate
```

### Issue: Migrations fail
Ensure your database is running and `.env` has correct credentials:
```bash
php artisan migrate:refresh  # Reset and re-run migrations (use with caution)
```

### Issue: npm packages not found
```bash
npm install
npm run build
```

### Issue: Permission denied errors
```bash
chmod -R 775 storage bootstrap/cache
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
