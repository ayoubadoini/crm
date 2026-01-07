#!/bin/bash

# CRM Application Docker Build Script
# This script automates the Docker build and deployment process for a CRM application using Docker Compose.
set -e

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Functions
print_header() {
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}========================================${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Check if Docker and Docker Compose are installed
check_docker() {
    print_header "Checking Docker Installation"
    
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    print_success "Docker is installed"
    
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    print_success "Docker Compose is installed"
}

# Create .env file if it doesn't exist
create_env_file() {
    print_header "Setting Up Environment"
    
    if [ ! -f .env ]; then
        print_warning ".env file not found. Creating from .env.example..."
        if [ -f .env.example ]; then
            cp .env.example .env
            print_success ".env file created from .env.example"
        else
            print_error ".env.example not found"
            exit 1
        fi
    else
        print_success ".env file already exists"
    fi
}

# Build Docker images
build_images() {
    print_header "Building Docker Images"
    
    docker-compose build --no-cache
    
    if [ $? -eq 0 ]; then
        print_success "Docker images built successfully"
    else
        print_error "Failed to build Docker images"
        exit 1
    fi
}

# Start services
start_services() {
    print_header "Starting Docker Services"
    
    docker-compose up -d --remove-orphans
    
    if [ $? -eq 0 ]; then
        print_success "Docker services started successfully"
    else
        print_error "Failed to start Docker services"
        exit 1
    fi
}

# Wait for database to be ready
wait_for_db() {
    print_header "Waiting for Database to be Ready"
    
    for i in {1..30}; do
        if docker-compose exec -T db mysqladmin ping -h localhost -u root -p"${MYSQL_ROOT_PASSWORD:-root}" &> /dev/null; then
            print_success "Database is ready"
            return 0
        fi
        echo "Attempt $i/30: Waiting for database..."
        sleep 2
    done
    
    print_error "Database failed to start"
    exit 1
}

# Generate Laravel app key
generate_app_key() {
    print_header "Generating Laravel Application Key"
    
    docker-compose exec -T app php artisan key:generate
    
    if [ $? -eq 0 ]; then
        print_success "Application key generated"
    else
        print_warning "Failed to generate application key"
    fi
}

# Run migrations
run_migrations() {
    print_header "Running Database Migrations"
    
    docker-compose exec -T app php artisan migrate --force
    
    if [ $? -eq 0 ]; then
        print_success "Migrations completed successfully"
    else
        print_warning "Some migrations may have failed"
    fi
}

# Install Node dependencies and build assets
build_assets() {
    print_header "Building Frontend Assets"
    
    docker-compose run --rm app npm install
    docker-compose run --rm app npm run build
    
    if [ $? -eq 0 ]; then
        print_success "Frontend assets built successfully"
    else
        print_warning "Frontend build completed with warnings"
    fi
}

# Create cache directories
create_cache_dirs() {
    print_header "Creating Cache Directories"
    
    docker-compose exec -T app mkdir -p storage/framework/cache
    docker-compose exec -T app mkdir -p storage/framework/sessions
    docker-compose exec -T app mkdir -p storage/framework/views
    docker-compose exec -T app chmod -R 775 storage bootstrap/cache
    
    print_success "Cache directories created"
}

# Show service status
show_status() {
    print_header "Docker Services Status"
    
    docker-compose ps
}

# Show application URLs
show_urls() {
    print_header "Application URLs"
    
    echo -e "${GREEN}Web Application:${NC} http://localhost"
    echo -e "${GREEN}Database Host:${NC} localhost:3306"
    echo -e "${GREEN}Redis:${NC} localhost:6379"
}

# Main build function
main() {
    echo ""
    print_header "CRM Application Docker Build"
    
    case "${1:-build}" in
        build)
            print_warning "Building and starting application..."
            check_docker
            create_env_file
            build_images
            start_services
            wait_for_db
            create_cache_dirs
            generate_app_key
            run_migrations
            build_assets
            show_status
            show_urls
            echo ""
            print_success "Build completed successfully!"
            ;;
        
        start)
            print_warning "Starting Docker services..."
            docker-compose up -d --remove-orphans
            show_status
            show_urls
            ;;
        
        stop)
            print_warning "Stopping Docker services..."
            docker-compose down
            print_success "Services stopped"
            ;;
        
        restart)
            print_warning "Restarting Docker services..."
            docker-compose restart
            show_status
            ;;
        
        logs)
            echo "Showing logs from all services (press Ctrl+C to exit)..."
            docker-compose logs -f
            ;;
        
        logs-app)
            echo "Showing logs from app service..."
            docker-compose logs -f app
            ;;
        
        bash)
            echo "Opening bash shell in app container..."
            docker-compose exec app bash
            ;;
        
        tinker)
            echo "Opening Laravel Tinker..."
            docker-compose exec app php artisan tinker
            ;;
        
        migrate)
            print_warning "Running database migrations..."
            docker-compose exec -T app php artisan migrate --force
            print_success "Migrations completed"
            ;;
        
        fresh)
            print_warning "This will reset the database. Continue? (yes/no)"
            read -r confirmation
            if [ "$confirmation" = "yes" ]; then
                docker-compose exec -T app php artisan migrate:fresh --force
                print_success "Database reset completed"
            else
                print_warning "Operation cancelled"
            fi
            ;;
        
        clean)
            print_warning "Removing Docker containers and volumes..."
            docker-compose down -v
            print_success "Cleanup completed"
            ;;
        
        rebuild)
            print_warning "Rebuilding Docker images..."
            check_docker
            build_images
            docker-compose up -d
            show_status
            ;;
        
        test)
            print_warning "Running tests..."
            docker-compose exec -T app php artisan test
            ;;
        
        *)
            echo "Usage: $0 {build|start|stop|restart|logs|logs-app|bash|tinker|migrate|fresh|clean|rebuild|test}"
            echo ""
            echo "Commands:"
            echo "  build       - Build and start the entire application (default)"
            echo "  start       - Start Docker services"
            echo "  stop        - Stop Docker services"
            echo "  restart     - Restart Docker services"
            echo "  logs        - Show logs from all services"
            echo "  logs-app    - Show logs from app service only"
            echo "  bash        - Open bash shell in app container"
            echo "  tinker      - Open Laravel Tinker shell"
            echo "  migrate     - Run database migrations"
            echo "  fresh       - Reset database (migrations:fresh)"
            echo "  clean       - Remove all containers and volumes"
            echo "  rebuild     - Rebuild Docker images"
            echo "  test        - Run tests"
            echo ""
            exit 1
            ;;
    esac
    
    echo ""
}

# Run main function
main "$@"
