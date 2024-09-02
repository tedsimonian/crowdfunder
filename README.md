# Fundmeister

Fundmeister is a platform for creating and managing crowdfunding campaigns.

## Our Mission

Our mission is to empower the community to come together and fund the projects they believe in. And to hold those projects and their creators accountable for their actions. Backers should be able to sleep well knowing that the funds they donate are being used correctly and that they have a say in how the funds are used.

## What Makes Us Different

- Campaigns are tightly integrated with their backers
- Backers have a say in how the funds are used
- Campaigns are transparent and accountable
- Campaign owners are held accountable for their actions
- Campaign funds are held in escrow ensuring the funds are used correctly
- and so much more!

## Our Technology

- Next.js
- TailwindCSS
- Clerk Authentication
- Drizzle ORM
- PostHog Analytics
- PostgreSQL
- File Management (UploadThing)
- Sentry Error Reporting

## Scripts

Use `pnpm` as our package manager.

- `db:generate` - Generate a new migration
- `db:migrate` - Run the migrations
- `db:push` - Push the migrations to the database
- `db:studio` - Start the Drizzle studio
- `dev` - Start the development server
- `build` - Build the project
- `start` - Start the production server
- `lint` - Run the linter

## Getting Started

1. Clone the repository
2. Run `pnpm install` to install the dependencies
3. Run `pnpm run db:push` to push the migrations to the database
   1. You only need to do this if you have no database or your database is out of sync.
4. Run `pnpm run dev` to start the development server

## Deployment

We use Vercel to deploy our application. The `main` branch is automatically deployed to production.

## Project Management

We use Trello to manage our project.

[Trello Board](https://trello.com/b/gtIzzEcd/fundmeister)
