import { ApolloClient, InMemoryCache } from '@apollo/client';
import { SchemaLink } from '@apollo/client/link/schema';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { resolvers } from './resolvers';
import { typeDefs } from './schema';

// In-process GraphQL server. No real network calls.
// The candidate can query this exactly like a real server.
const schema = makeExecutableSchema({ typeDefs, resolvers });

export const apolloClient = new ApolloClient({
  link: new SchemaLink({ schema }),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          // Cursor-based pagination. Left default so the candidate
          // can choose a merge policy if they want one.
          photos: {
            keyArgs: ['since'],
          },
        },
      },
    },
  }),
});
