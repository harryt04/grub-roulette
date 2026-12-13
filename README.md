# Grub Roulette

A simple, free, and open-source web app that helps you find a random restaurant near you. Discover new and locally owned places!

## Built With

- [React](https://reactjs.org/) + [Next.js](https://nextjs.org/docs) (App Router)
- [shadcn/ui](https://ui.shadcn.com/) (base-nova styling with [UI SDK](https://ui-sdk.dev/) behaviors)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Google Maps API](https://developers.google.com/maps)
- [Vercel Web Analytics](https://vercel.com/docs/analytics) and [Speed Insights](https://vercel.com/docs/speed-insights)

[Visit Grub Roulette](https://grub.harryt.dev)

---

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. Follow the steps below to set up the project locally and start contributing.

### Prerequisites

You'll need a [Google Maps API key](https://developers.google.com/maps/documentation/javascript/get-api-key) with the following APIs enabled:
- Places API (New)
- Geocoding API
- Maps Static API (for photos)

### Run Locally

1. **Clone the repository:**

   ```sh
   git clone https://github.com/harryt04/grub-roulette.git grub-roulette
   cd grub-roulette
   ```

2. **Create your feature branch:**

   ```sh
   git checkout -b feature/your-feature-name
   ```

3. **Install dependencies:**

   ```sh
   pnpm install
   ```

4. **Configure environment variables:**

   ```sh
   cp .env.local.example .env.local
   ```

   Open `.env.local` and add your Google Maps API key:

   ```
   GOOGLE_MAPS_API_KEY=your_key_here
   ```

5. **Run the app:**

   ```sh
   pnpm run dev
   ```

### Testing

```sh
pnpm run test:unit          # run unit tests once
pnpm run test:unit:watch    # run unit tests in watch mode

# E2E tests require a production build:
pnpm run build && pnpm run start
# then in another terminal:
pnpm run test:e2e
```

### Before Submitting a PR

You can verify your changes locally before pushing — or push and let CI handle it for you.

**Local check (optional but faster feedback):**
```sh
pnpm run lint && pnpm exec tsc --noEmit && pnpm run test:unit
```

**CI will automatically run on every PR (as parallel jobs):**
- Prettier + ESLint
- TypeScript type-check
- Production build
- Unit tests
- E2E tests (Chromium)

### Submit a Pull Request

- Target branch: **`master`**
- Ensure your branch is up to date with `master`
- Open a pull request on GitHub — CI will run all checks automatically

---

Thank you for contributing to Grub Roulette!

## Package manager

Use pnpm 11.24.0, pinned in `package.json`. Install it with
`npm install --global pnpm@11.24.0` if pnpm is not available.
Run `pnpm install --frozen-lockfile` after cloning. Commit `pnpm-lock.yaml`
when dependencies change; do not generate npm or Yarn lockfiles.

## Node.js runtime

Use Node.js 26 (Active LTS) for local development, validation, and deployment.
The runtime is declared in `package.json` (`engines`) and `.nvmrc`, which pins
the validated patch release (26.13.0).

With nvm installed, run `nvm install` and `nvm use` from the repository root.
CI reads the same checked-in `.nvmrc` through `actions/setup-node`'s
`node-version-file` input. Update `.nvmrc` when changing the validated Node
version, keeping `package.json`'s supported major version aligned.
