# Link Up

**Live demo:** https://ziadhanii.github.io/Dating-App-Client/

The web client for a dating app. Members register or sign in, browse other members, open a profile with their photos, and send messages. It is an Angular single-page app that talks to the Dating-App-API for accounts, members and messages.

## What is in it

- **Accounts** - register and sign in against the API, with the signed-in member kept in `localStorage` and restored on reload, plus a route guard on the member pages.
- **Members** - a member list with filters, and a detail page per member with their photos.
- **Lists** - the members you have liked.
- **Messages** - the conversation view.
- **Errors** - an interceptor turns API failures into a toast or a full error page, and there are deliberate error routes for testing.

## Screenshots

The app, annotated. Images live in `docs/screenshots`.

| | |
|:--:|:--:|
| <img src="docs/screenshots/landing-page.png" alt="Sign in from the header, or register below to create an account." width="420"> | <img src="docs/screenshots/sign-up-dialog.png" alt="Sign up asks for a display name, email and password; Register stays disabled until all three are filled." width="420"> |

## Run it

You need the API running; the development build points at `https://localhost:5001/api/`.

```bash
npm install
npm start          # http://localhost:4200
```

Build for production with `npm run build`; the output lands in `dist/Dating-App/browser`.

### Run it with Docker

```bash
docker compose up
```

That builds the app and serves it on <http://localhost:8080>. The production build calls the API on a relative `api/` path, and nginx proxies that to `API_URL`, so point it at your API:

```bash
API_URL=http://localhost:5001/api/ docker compose up
```

Or put it in a `.env` file next to `docker-compose.yml` (see `.env.example`). Unknown paths fall through to `index.html`, so Angular's client-side routes work on a refresh.

## Built with

- Angular with standalone components, signals and the new control flow, built by `@angular/build`
- Angular Router with view transitions, and a functional HTTP interceptor for errors
- Tailwind CSS with daisyUI for the styling
- Vitest for unit tests
