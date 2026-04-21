# Photobucket Mobile Starter

Starter repo for the Photobucket Mobile Tech Lead coding challenge.

## What this is

A minimal Expo app with a 4-tab shell, Apollo Client wired to an in-process mock GraphQL server, and ~170 mock photos ready to query. You'll be adding a fifth tab as part of the exercise.

## Setup

```bash
npm install
npm start
```

Then press `i` for iOS simulator, `a` for Android emulator, or `w` for web.

The mock GraphQL server runs in-process — no separate server to start.

If the bundler complains about package versions, run `npx expo install --check` to align dependencies with the Expo SDK.

## Project structure

```
src/
├── apollo/
│   ├── client.ts         # Apollo Client + SchemaLink setup
│   ├── schema.ts         # GraphQL typedefs
│   ├── resolvers.ts      # Mock resolvers
│   └── mockData.ts       # ~170 mock photos
├── navigation/
│   └── TabNavigator.tsx  # Bottom tabs
├── screens/
│   ├── HomeScreen.tsx
│   ├── GroupsScreen.tsx
│   ├── FinderScreen.tsx
│   └── SettingsScreen.tsx
├── theme/
│   └── tokens.ts         # Brand tokens
└── components/           # empty — add whatever you need

schema.graphql            # Schema in SDL, for reference
CHALLENGE.md              # Your instructions
```

## GraphQL schema

See `schema.graphql`. Key query:

```graphql
query {
  photos(first: 50) {
    edges {
      node {
        id
        thumbnailUrl
        capturedAt
        location { lat lng }
      }
      cursor
    }
    pageInfo { hasNextPage endCursor }
    totalCount
  }
}
```

The mock server adds ~350ms of simulated latency per request so loading states are visible.

## What to build

See `CHALLENGE.md`.
