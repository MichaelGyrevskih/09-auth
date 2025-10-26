# Authentication Setup Instructions

## Environment Variables

Create a `.env.local` file in the root directory with the following content:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

For production deployment on Vercel, update the URL to your deployed app URL:

```
NEXT_PUBLIC_API_URL=https://your-app-name.vercel.app
```

## Project Structure

The project now includes:

### Route Groups

- `app/(auth routes)/` - Public authentication routes (sign-in, sign-up)
- `app/(private routes)/` - Protected routes (profile, notes)

### API Integration

- `lib/api/api.ts` - Base axios configuration
- `lib/api/clientApi.ts` - Client-side API functions
- `lib/api/serverApi.ts` - Server-side API functions

### Authentication

- `lib/store/authStore.ts` - Zustand store for auth state
- `components/AuthProvider/AuthProvider.tsx` - Auth context provider
- `components/AuthNavigation/AuthNavigation.tsx` - Dynamic navigation
- `middleware.ts` - Route protection

### Pages

- Sign-in page: `/sign-in`
- Sign-up page: `/sign-up`
- Profile page: `/profile`
- Edit profile page: `/profile/edit`

## Features Implemented

✅ Route groups structure
✅ Authentication pages (sign-in, sign-up)
✅ Profile management
✅ Route protection with middleware
✅ Auth state management with Zustand
✅ API integration with cookie support
✅ Dynamic navigation based on auth state
✅ Image optimization for remote avatars

## Next Steps

1. Set up the environment variables
2. Test the authentication flow
3. Deploy to Vercel
4. Update the production API URL
