# E-commerce Project with Google OAuth and Supabase

This project is an e-commerce platform built with Next.js, React, and TypeScript, now extended with Google OAuth authentication using Supabase. It features a registration page, login page, and a dashboard, with email/password authentication and newly integrated Google login functionality.

## Table of Contents

- [Project Setup](#project-setup)
- [Supabase Configuration](#supabase-configuration)
  - [Enable Google OAuth in Supabase](#enable-google-oauth-in-supabase)
  - [Google Cloud Console Setup](#google-cloud-console-setup)
  - [Configure Redirect URLs](#configure-redirect-urls)
  - [Supabase URL and API Key in Code](#supabase-url-and-api-key-in-code)
- [Database Connection](#database-connection)
- [Running the Project Locally](#running-the-project-locally)
- [Troubleshooting Common Issues](#troubleshooting-common-issues)
- [API Endpoints](#api-endpoints)
- [Data Structure](#data-structure)
- [Styling & Design System](#styling--design-system)
- [Performance Optimizations](#performance-optimizations)
- [Testing & Verification](#testing--verification)
- [Future Enhancements](#future-enhancements)
- [Deployment](#deployment)
- [Code Quality Standards](#code-quality-standards)
- [Security Considerations](#security-considerations)
- [Browser Support](#browser-support)
- [License](#license)
- [Contact & Support](#contact--support)

## Project Setup

To get this project up and running, follow these steps:

1.  **Clone the repository:**

    ```bash
    git clone <your-repository-url>
    cd project-beauty-e-commerce
    ```

2.  **Install dependencies:**

    ```bash
    pnpm install
    ```

## Supabase Configuration

This project uses Supabase for authentication. To enable Google OAuth, you need to configure both your Supabase project and Google Cloud Console.

### Enable Google OAuth in Supabase

1.  Go to your Supabase project dashboard.
2.  Navigate to **Authentication** > **Providers**.
3.  Find **Google** in the list of providers and enable it.
4.  You will need to provide a **Google Client ID** and **Google Client Secret**. Keep this tab open as you will get these from the Google Cloud Console.

### Google Cloud Console Setup

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a new project or select an existing one.
3.  Navigate to **APIs & Services** > **OAuth consent screen**.
    -   Configure the consent screen, providing an application name, user support email, and developer contact information.
4.  Navigate to **APIs & Services** > **Credentials**.
    -   Click **+ CREATE CREDENTIALS** and select **OAuth client ID**.
    -   Choose **Web application** as the Application type.
    -   Give your OAuth client a name (e.g., `Supabase Google OAuth`).
    -   Under **Authorized JavaScript origins**, add:
        -   `http://localhost:3000` (for local development)
        -   Your production domain (e.g., `https://your-ecommerce-domain.com`)
    -   Under **Authorized redirect URIs**, add:
        -   `http://localhost:3000/auth/callback` (for local development)
        -   `https://your-ecommerce-domain.com/auth/callback` (for production)
        -   You can find the exact redirect URI from your Supabase Google provider settings (it usually looks like `https://<your-supabase-ref-id>.supabase.co/auth/v1/callback`). Copy this from Supabase and add it here.
    -   Click **CREATE**.
    -   You will be presented with your **Client ID** and **Client Secret**. Copy these values.

### Configure Redirect URLs

Ensure that the `redirectTo` URL in your `handleGoogleLogin` function in `app/login/page.tsx` matches the authorized redirect URIs configured in Google Cloud Console and Supabase. For local development, it is set to `window.location.origin + '/auth/callback'` which typically resolves to `http://localhost:3000/auth/callback`.

### Supabase URL and API Key in Code

Create a `.env.local` file in the root of your project with the following environment variables:

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

-   Replace `YOUR_SUPABASE_URL` with your Supabase project URL (e.g., `https://abcdefghijk.supabase.co`). You can find this in your Supabase project settings under **API**.
-   Replace `YOUR_SUPABASE_ANON_KEY` with your Supabase project's `anon` public key. This is also found in your Supabase project settings under **API**.

These variables are accessed in `lib/supabase.ts` to initialize the Supabase client.

## Database Connection

When a user authenticates via Google OAuth with Supabase, a new entry is automatically created in the `auth.users` table if they don't already exist. Supabase handles the linking of the Google account to the user's profile. No manual schema adjustments are typically required for the basic authentication flow. If you have a custom `public.profiles` table, you might need to set up a trigger or a Supabase Function to automatically create a profile entry for new Google-authenticated users.

Example SQL for a basic `profiles` table:

```sql
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  updated_at TIMESTAMP WITH TIME ZONE,
  username TEXT UNIQUE,
  avatar_url TEXT,
  website TEXT,

  PRIMARY KEY (id),
  UNIQUE(username)
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);
```

## Running the Project Locally

1.  Ensure you have Node.js and pnpm installed.
2.  Follow the [Project Setup](#project-setup) and [Supabase Configuration](#supabase-configuration) steps.
3.  Run the development server:

    ```bash
    pnpm dev
    ```

    The application will be accessible at `http://localhost:3000`.

## Troubleshooting Common Issues

-   **Missing Environment Variables**: Ensure your `.env.local` file is correctly set up with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
-   **Incorrect Redirect URLs**: Double-check that the Authorized Redirect URIs in Google Cloud Console and Supabase match the `redirectTo` option in your code.
-   **CORS Issues**: If you encounter CORS errors, verify that your Authorized JavaScript origins in Google Cloud Console include `http://localhost:3000` and your production domain.
-   **Supabase Auth Errors**: Check your Supabase project logs for detailed error messages.
-   **Google Consent Screen Not Verified**: If your Google Cloud project is new, the OAuth consent screen might need verification from Google if you're using sensitive scopes or making it publicly available. For development, you can add test users.

## API Endpoints

### Authentication

-   **POST** `/api/auth` (Deprecated - now handled by Supabase client-side)
    -   *Note: This endpoint was removed as authentication is now handled directly via Supabase client library.*

## Data Structure

### Product Model

```typescript
type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  bestseller?: boolean;
  newArrival?: boolean;
}
```

### Cart Item Model

```typescript
type CartItem = {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  qty: number;
  shade: string;
}
```

## Styling & Design System

-   **Color Palette**: Primary, secondary, accent, muted colors
-   **Typography**: Heading, accent, and body fonts
-   **Components**: Rounded corners, glass effects, shadow utilities
-   **Responsive**: Mobile-first design with breakpoints (sm, md, lg, xl)
-   **Animations**: Smooth transitions, hover effects, scroll-based animations

## Performance Optimizations

-   Image optimization with Next.js Image component
-   Lazy loading for product images
-   Memoization of filtered products (useMemo)
-   Static pre-rendering for pages
-   Code splitting and lazy loading of components

## Testing & Verification

### Tested Features

✅ Home page loads correctly
✅ Shop page with filtering and sorting works
✅ Product page displays correctly
✅ Add to Bag button functionality
✅ Cart page displays items
✅ Login page form submission
✅ Navigation between pages
✅ Dark mode toggle
✅ Mobile responsive design
✅ Footer links navigation
✅ Google OAuth login via Supabase

### Build Status

✅ Production build successful
✅ No TypeScript errors
✅ All routes properly configured
✅ Zero ESLint warnings

## Future Enhancements

1.  **Cart State Management**
    -   Implement Context API or Zustand for global cart state
    -   Persist cart to localStorage
    -   Real-time cart synchronization
2.  **User Authentication**
    -   Implement JWT token-based authentication
    -   Secure password hashing
    -   User session management
    -   Protected routes
3.  **Payment Integration**
    -   Stripe or PayPal integration
    -   Checkout flow
    -   Order confirmation emails
    -   Payment receipt generation
4.  **Database Integration**
    -   MongoDB or PostgreSQL setup
    -   User profiles and order history
    -   Product inventory management
    -   Review and rating system
5.  **Search & Filtering**
    -   Full-text search functionality
    -   Advanced filter combinations
    -   Search suggestions/autocomplete
6.  **Admin Dashboard**
    -   Product management
    -   Order management
    -   User management
    -   Analytics and reporting
7.  **Email Notifications**
    -   Order confirmation emails
    -   Shipping updates
    -   Promotional emails
    -   Newsletter system
8.  **Performance**
    -   Implement caching strategies
    -   CDN integration
    -   Database query optimization
    -   API rate limiting

## Deployment

The application is ready for deployment on:

-   **Vercel** (recommended for Next.js)
-   **Netlify**
-   **AWS Amplify**
-   **Docker containers**
-   **Traditional Node.js servers**

### Environment Variables

Create a `.env.local` file with:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## Code Quality Standards

-   **TypeScript**: Strict mode enabled
-   **ESLint**: Configured with React, TypeScript, and accessibility rules
-   **Naming Conventions**: camelCase for variables/functions, PascalCase for components
-   **File Organization**: Feature-based structure
-   **Component Pattern**: Functional components with hooks
-   **Error Handling**: Try-catch blocks, error boundaries ready

## Security Considerations

-   HTTPS enforced in production
-   CORS headers configured
-   XSS protection via React's built-in escaping
-   CSRF token implementation ready
-   Input validation on forms
-   Secure authentication endpoints

## Browser Support

-   Chrome (latest)
-   Firefox (latest)
-   Safari (latest)
-   Edge (latest)
-   Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is proprietary and confidential.

## Contact & Support

For issues or questions, please contact the development team.

---
**Last Updated**: June 11, 2026
**Status**: ✅ Production Ready with Google OAuth
**Version**: 1.1.0
