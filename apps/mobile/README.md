# Balansi Mobile App

Balansi is a mobile-first personal finance tracker for Philippine pesos. This app uses Expo, React Native, TypeScript, Expo Router, NativeWind, and Clerk.

The current app includes Clerk sign-in and sign-up flows and a signed-in tab shell. Dashboard figures use a hard-coded fixture, not live finance data. The Dashboard also shows two static Savings account cards and a Recent Transactions list from the same fixture, sorted newest-first and grouped by month; these are mock content, not live user data. The My Accounts and Recent Transactions View All actions both open the Accounts placeholder. Categories, Accounts, and Add are placeholders; transaction entry and finance data access are not implemented.

## Get started

1. From the repository root, install workspace dependencies:

   ```bash
   pnpm install
   ```

2. Set `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` in `apps/mobile/.env`, then start the mobile app from the repository root:

   ```bash
   pnpm mobile
   ```

From `apps/mobile`, the platform-specific scripts are `pnpm android`, `pnpm ios`, and `pnpm web`. Routes and screens live under `src/app`, using [Expo Router file-based routing](https://docs.expo.dev/router/introduction).

## Checks

From the repository root, run `pnpm check` for workspace lint, type-check, and test scripts. The mobile package currently defines lint and type-check scripts, but no test script.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
