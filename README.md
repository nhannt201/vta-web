This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Docker Deployment

### Prerequisites
- Docker and Docker Compose installed on your system
- Strapi backend running locally at port 1337

### Build and Run with Docker

#### 1. Build the Docker image:

```bash
yarn docker:build
```

#### 2. Push to Docker Hub (Optional):

Update your Docker Hub username in package.json and run:

```bash
yarn docker:push
```

#### 3. Run with Docker Compose:

The docker-compose.yml file is configured to run the Next.js app:

```bash
# Start the container
yarn docker:compose:up

# View logs
yarn docker:compose:logs

# Stop the container
yarn docker:compose:down
```

> **Note**: Make sure your Strapi instance is running locally at port 1337 before starting the Next.js container. The Next.js container will connect to your local Strapi using the `host.docker.internal` DNS name.

#### Environment Variables

The application reads environment variables from `.env.production` file for Docker deployment. This file is automatically copied into the Docker container during the build process.

1. Create a `.env.production` file in the root of your project with:

```
# For accessing Strapi from inside the Docker container
NEXT_PUBLIC_STRAPI_API_URL=http://host.docker.internal:1337
```

**Important Notes:**
- `host.docker.internal` is a special Docker DNS name that allows the container to access services running on your host machine (where Strapi is running locally)
- On some Docker setups, you might need to use your host machine's IP address instead
- The `.env.production` file is automatically copied into the container during build

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
