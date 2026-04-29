# Deployment Guide

## Prerequisites

- Docker and Docker Compose
- VPS with at least 1GB RAM and 10GB storage
- Domain name (optional, for production SSL)

## Environment Variables

Create a `.env` file with the following variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string for app runtime | `postgresql://app_runtime_user:password@host/database?sslmode=require` |
| `MIGRATION_DATABASE_URL` | Separate privileged connection for migrations | `postgresql://migration_owner_user:password@host/database?sslmode=require` |
| `BETTER_AUTH_SECRET` | Secret key for Better Auth session encryption | Generate a 32+ character random string |
| `BETTER_AUTH_URL` | Public URL of the application | `http://localhost:3000` |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Trusted origins for CORS | `http://localhost:3000` |
| `SETUP_TOKEN` | Secret token for initial admin setup | Generate a secure random string |
| `NEXT_PUBLIC_APP_URL` | Public URL for client-side code | `http://localhost:3000` |
| `NODE_ENV` | Environment mode (set to `production` in docker-compose) | `production` |

Generate secure secrets:

```bash
openssl rand -base64 32
```

## Build & Run

```bash
docker compose up -d
```

This starts both the app and database containers.

## Database Migrations

After the containers are running, execute migrations:

```bash
docker compose exec app npm run db:migrate
```

## First Admin Setup

1. Visit `http://your-domain:3000/id/setup`
2. Enter the `SETUP_TOKEN` value you set in your environment
3. Create the first admin account with email and password

## SSL/TLS

For production deployments, use a reverse proxy (Caddy, Nginx) in front of the Docker containers:

## Security Notes

### Database Port Exposure

The `docker-compose.yml` exposes Postgres on port `5432` for local development convenience. **This is a security risk in production.**

For local development, use `127.0.0.1:5432:5432` instead of `0.0.0.0:5432:5432` to restrict access to localhost only:

```yaml
ports:
  - "127.0.0.1:5432:5432"
```

In production, remove the `ports` section entirely or use a VPN to access managed Postgres.

### Production Database

The `docker-compose.yml` Postgres service is intended for **local development only**. For production, use a managed Postgres provider such as **Neon Serverless Postgres** (or Railway, Supabase, etc.) to avoid running a database container on the VPS.

Update `DATABASE_URL` in your `.env` to point to your managed Postgres instance.

```nginx
# Nginx example
server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Or use Caddy for automatic HTTPS:

```caddy
# Caddyfile
your-domain.com {
    reverse_proxy localhost:3000
}
```

## Troubleshooting

### Container fails to start

Check logs:

```bash
docker compose logs app
```

### Database connection errors

Ensure the `db` container is healthy:

```bash
docker compose ps
docker compose logs db
```

### Migrations fail

Run migrations manually:

```bash
docker compose exec app npm run db:migrate
```

### Reset database

To completely reset the database:

```bash
docker compose down -v
docker compose up -d
docker compose exec app npm run db:migrate
```

## Updating

```bash
docker compose pull
docker compose up -d --build
docker compose exec app npm run db:migrate
```
