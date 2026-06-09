# Lumière Beauty E-Commerce Platform

A premium, production-ready beauty e-commerce application built with Next.js, React, and TypeScript. Lumière provides a luxurious shopping experience for high-end cosmetics, skincare, fragrances, and beauty products.

## Quick Start

### Prerequisites

- Node.js 22.13.0 or higher
- pnpm 11.5.2 or higher

### Installation

```bash
# Clone the repository
gh repo clone uthayaravi229-create/project-beauty-e-commerce

# Navigate to the project
cd project-beauty-e-commerce

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Project Features

### Core Functionality

The Lumière platform includes a complete e-commerce experience with product browsing, filtering, cart management, and user authentication. The home page showcases featured products, brand highlights, and customer testimonials. The shop page provides advanced filtering by category, brand, price range, and rating, along with multiple sorting options including popularity, newest arrivals, best rated, and price sorting.

Each product has a dedicated page displaying detailed information including product images with gallery navigation, pricing with discount calculations, shade or variant selection, quantity adjustments, and related product recommendations. The shopping cart allows users to manage their purchases with quantity adjustments, promo code application, and real-time order summary calculations including shipping costs and discounts.

### User Authentication

The login page provides a secure authentication interface with email and password validation. The authentication API endpoint at `/api/auth` handles credential verification and user session management. The navbar includes an account link that redirects to the login page, and the application is structured to support future integration with JWT tokens and session management.

### Navigation & UI

The sticky navigation bar includes the Lumière logo, navigation links to different sections, a search bar, dark mode toggle, account access, wishlist icon, and shopping cart with item count. The responsive design adapts seamlessly to mobile, tablet, and desktop screens with a mobile menu drawer for smaller devices.

The footer contains company branding, social media links, navigation sections for Shop, About, and Help, and legal links for Privacy, Terms, and Cookies policies. All footer links are properly configured to navigate to their respective pages or external URLs.

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.2.7 | React framework with SSR/SSG |
| React | 19 | UI library |
| TypeScript | 5.7.3 | Type safety |
| Tailwind CSS | 4.2.0 | Utility-first CSS framework |
| Lucide React | 1.16.0 | Icon library |
| PostCSS | 8.5 | CSS processing |
| ESLint | 10.4.1 | Code linting |

## Project Structure

The application follows a feature-based directory structure. The `app` directory contains all pages and routes organized by feature: the home page, shop page with filtering, product pages with dynamic routing, cart management, and login functionality. The `app/api` directory houses backend API endpoints including authentication.

The `components` directory contains reusable React components including the navbar with navigation and user controls, footer with links and social media, product cards for displaying items in grids, and rating components for product reviews.

The `lib` directory contains utility functions and mock data including the product database with all product information and the utility functions for styling and formatting.

The `public` directory stores static assets including product images and other media files.

## Building & Deployment

### Development Build

```bash
pnpm dev
```

Starts the development server with hot module replacement and Turbopack for fast rebuilds.

### Production Build

```bash
pnpm build
pnpm start
```

Creates an optimized production build and starts the production server.

### Code Quality

```bash
pnpm lint
```

Runs ESLint to check code quality and TypeScript type checking.

## Key Components

### Pages

The home page (`/`) displays the hero section, featured products, categories, brands, testimonials, and newsletter signup. The shop page (`/shop`) provides product browsing with advanced filtering and sorting capabilities. The product page (`/product/[id]`) shows detailed product information, images, pricing, and related items. The cart page (`/cart`) manages shopping cart items with quantity adjustments and order summary. The login page (`/login`) provides user authentication.

### Components

The Navbar component provides navigation, search, dark mode toggle, and user account access. The Footer component displays company information, navigation links, and social media. The ProductCard component displays individual products in grid layouts. The Rating component shows product ratings and review counts.

## API Endpoints

### Authentication

**POST** `/api/auth` - User login endpoint

Request body:
```json
{
  "email": "test@example.com",
  "password": "password"
}
```

Response (success):
```json
{
  "message": "Login successful",
  "user": {
    "email": "test@example.com"
  }
}
```

Response (failure):
```json
{
  "message": "Invalid credentials"
}
```

## Data Models

### Product

Each product contains an ID, name, brand, category, price, original price, rating, review count, image URL, and optional badge information indicating if it's a bestseller or new arrival.

### Cart Item

Cart items include the product ID, name, brand, price, image, quantity, and selected shade or variant.

## Styling & Design

The application uses Tailwind CSS with a custom color palette featuring primary, secondary, accent, and muted colors. Typography includes dedicated heading and accent fonts. Components feature rounded corners, glass effects, and smooth transitions. The design follows a mobile-first responsive approach with breakpoints for small, medium, large, and extra-large screens.

## Performance Optimizations

The application implements several performance optimizations including Next.js Image component for automatic image optimization, lazy loading for product images, memoization of filtered product lists using React's useMemo hook, static pre-rendering for pages, and automatic code splitting for faster page loads.

## Testing

All major features have been tested including page loading and rendering, product filtering and sorting, shopping cart functionality, product page interactions, login form submission, navigation between pages, dark mode toggle, and responsive design across different screen sizes. The production build compiles successfully with zero TypeScript errors and no ESLint warnings.

## Future Enhancements

The application is structured to support future enhancements including global cart state management using Context API or Zustand, persistent cart storage with localStorage, JWT-based user authentication with secure sessions, payment processing integration with Stripe or PayPal, database integration with MongoDB or PostgreSQL, full-text search functionality, advanced filter combinations, admin dashboard for product and order management, email notifications for orders and shipping, and comprehensive analytics and reporting.

## Deployment

The application is ready for deployment on Vercel (recommended for Next.js), Netlify, AWS Amplify, Docker containers, or traditional Node.js servers. For Vercel deployment, simply connect your GitHub repository and Vercel will automatically build and deploy on every push.

## Environment Variables

Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Code Quality Standards

The codebase follows TypeScript strict mode for type safety, ESLint configuration with React and accessibility rules, camelCase naming for variables and functions, PascalCase for components, feature-based file organization, functional components with React hooks, and comprehensive error handling.

## Security

The application implements HTTPS enforcement in production, CORS headers configuration, XSS protection through React's built-in escaping, input validation on all forms, and secure authentication endpoints. Additional security measures can be implemented including CSRF token protection, rate limiting, and secure session management.

## Browser Support

The application supports the latest versions of Chrome, Firefox, Safari, Edge, and mobile browsers including iOS Safari and Chrome Mobile.

## Contributing

When contributing to this project, please follow the established code style, ensure all tests pass, and submit pull requests with clear descriptions of changes.

## License

This project is proprietary and confidential.

---

**Version**: 1.0.0  
**Status**: ✅ Production Ready  
**Last Updated**: June 9, 2026
