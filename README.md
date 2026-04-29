# RentalOps Indonesia

Admin-only equipment rental management for Indonesian small businesses.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Neon Serverless Postgres with Drizzle ORM
- **Auth**: Better Auth
- **UI**: shadcn/ui + Tailwind CSS
- **Internationalization**: next-intl (Indonesian-first)
- **Forms**: TanStack Form + Zod
- **Linting/Formatting**: Biome
- **URL State**: nuqs

## Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd equipment-rental-mvp

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your values

# Start with Docker
docker compose up -d

# Run database migrations
docker compose exec app npm run db:migrate

# Create first admin at http://localhost:3000/id/setup
```

## Development

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run typecheck  # Type check
npm run lint       # Lint with Biome
npm run test       # Run unit tests
npm run test:e2e   # Run E2E tests
```

## Deployment

See [docs/deployment.md](docs/deployment.md) for full deployment guide including:

- VPS setup with Docker
- Environment configuration
- Database migrations
- SSL/TLS with reverse proxy
- Troubleshooting
