# Demo Chat Application - Frontend

A minimalist Next.js application with Redux Toolkit for state management.

## Features

- Next.js 14 with App Router
- Redux Toolkit with RTK Query for API state management
- TypeScript
- Tailwind CSS with minimalist black, white, and dark-zinc color scheme
- Poppins font

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

Create a `.env.local` file to configure the API URL:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Project Structure

- `app/` - Next.js app directory with pages and layouts
- `components/` - React components
- `lib/` - Redux store and API configuration
- `app/globals.css` - Global styles with Tailwind

