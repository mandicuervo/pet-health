# PetHealth Frontend

Angular web application for tracking the health and care of pets. The
frontend manages pets, weight records, meals, the food diary, and pet profiles.

Language versions: [Portuguese](README.pt.md) | [Spanish](README.es.md)

## Features

- Sign up and login with Google Authentication/Firebase
- Initial pet setup
- Switch between multiple pets
- Weight and daily calorie dashboard
- Weight history
- Meal and health record entry
- Food catalog and daily meal plan
- Pet profile, customization, and theme preferences
- Portuguese, English, and Spanish interface
- Local persistence in the browser with `localStorage`

## Technologies

- Angular 22
- TypeScript 6
- RxJS 7
- Firebase Authentication
- Angular Router
- `@ngx-translate/core`
- SCSS
- Vitest

## Requirements

- Node.js and npm
- A Firebase Authentication project
- The PetHealth API running on `http://localhost:3000`

## Installation

```bash
npm install
```

Copy the example file and add the Firebase web application values:

**Windows Command Prompt**

```bash
copy .env.example .env
```

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

Complete `.env`:

```dotenv
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
```

Firebase configuration is included publicly in the frontend bundle. Restrict the
API key usage in Google Cloud Console and enable the Google provider in Firebase
Authentication. Never add administrator credentials or service-account files.

Before `npm start`, `npm run build`, `npm run watch`, and `npm test`, the
`scripts/generate-firebase-config.mjs` script generates
`src/app/core/services/firebase-config.generated.ts` from `.env`.

## Local development

Start the API on port `3000`, then run:

```bash
npm start
```

Open `http://localhost:4200/`.

The Angular CLI proxy in `proxy.conf.json` forwards `/api/*` requests to
`http://localhost:3000`.

## Scripts

```bash
npm start        # Generates Firebase config and starts development server
npm run build    # Generates Firebase config and creates production build
npm run watch    # Generates Firebase config and builds in watch mode
npm test         # Generates Firebase config and runs unit tests
npm run ng -- <command>
                 # Runs Angular CLI commands
```

Examples:

```bash
npm run ng -- generate component src/app/features/example
npm run ng -- generate --help
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Dashboard |
| `/welcome` | Welcome screen |
| `/login` | Login |
| `/register` | Sign up |
| `/setup` | First pet setup |
| `/pets/new` | Add another pet |
| `/weight` | Weight tracking |
| `/records/new` | New record |
| `/food-diary` | Food diary |
| `/foods` | Food catalog and management |
| `/profile` | Profile |
| `/profile/customization` | Pet customization |

## Project structure

```text
src/
  app/
    core/
      components/   # Shared components
      models/       # Data types and models
      services/     # API, authentication, state, and theme
      utils/        # Shared utilities
    features/
      auth/         # Welcome, login, and sign-up
      dashboard/    # Main summary
      food-diary/   # Feeding history
      foods/        # Food catalog
      pet-customization/ # Pet setup
      profile/      # Profile and preferences
      records/      # Record forms
      weight/       # Weight tracking
  public/
    i18n/           # Translation files
    images/         # Public images
```

## API and authentication

Frontend methods call relative `/api` paths with `HttpClient`. The
`firebaseAuthInterceptor` adds the Firebase token as
`Authorization: Bearer <token>` on API requests.

1. The user signs in with Google through Firebase.
2. The frontend obtains the current session ID token.
3. The interceptor sends the token with `/api/*` requests.
4. The proxy forwards requests to the API on port `3000`.

## Tests

Run the unit test suite with:

```bash
npm test
```

Tests use Vitest through the Angular CLI.

## Production build

```bash
npm run build
```

Optimized artifacts are generated in `dist/pet-health/browser/`.
