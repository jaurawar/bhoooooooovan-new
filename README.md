# BhoovanMart 🇮🇳

BhoovanMart is a Swadeshi-first Indian marketplace where state of origin, cultural identity, maker authenticity, and trust take absolute precedence.

## Architecture

- **Frontend**: Next.js 14 (App Router), Vanilla CSS / CSS Modules
- **Backend**: NestJS, TypeORM
- **Database**: PostgreSQL 15
- **Infrastructure**: Docker & Docker Compose (Monorepo)

## Components

- **Interactive India Map**: Primary navigation mechanism.
- **State Storefronts**: State-specific product discovery.
- **Swadeshi Score**: Trust metric for authentic sellers.

## Prerequisite

- Docker & Docker Compose
- Node.js (Optional, can run entirely in Docker)

## Setup & Run

The entire stack is containerized.

1.  **Clone & Start**:
    ```bash
    docker-compose up --build
    ```

    This will start:
    - Frontend at [http://localhost:3000](http://localhost:3000)
    - Backend at [http://localhost:3001](http://localhost:3001)
    - Postgres Database on port 5432

2.  **Seed Data**:
    To populate the database with dummy data, access the backend container and run the seed script:
    
    ```bash
    # Open a new terminal
    docker exec -it bhoovan_backend sh
    
    # Run seed script
    npx ts-node src/seed.ts
    ```

## Folder Structure

```
bhoovan-mart/
├── backend/            # NestJS API
│   ├── src/
│   │   ├── entities/   # TypeORM Database Models
│   │   └── ...
│   └── Dockerfile
├── frontend/           # Next.js Web App
│   ├── src/
│   │   ├── app/        # Pages & Routes
│   │   ├── components/ # Reusable UI Components
│   │   └── ...
│   └── Dockerfile
└── docker-compose.yml  # Orchestration
```

## Features Implemented (MVP)

- [x] Monorepo Setup
- [x] Database Schema (Users, Sellers, Products)
- [x] Frontend Layout & Design System
- [x] Interactive India Map (Placeholder implementation)
- [x] State-wise Product Discovery Logic
- [x] Seller & Admin Dashboards
