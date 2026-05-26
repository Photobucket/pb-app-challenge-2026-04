export const typeDefs = /* GraphQL */ `
  scalar DateTime

  type Photo {
    id: ID!
    url: String!
    thumbnailUrl: String!
    capturedAt: DateTime!
  }

  type PhotoEdge {
    node: Photo!
    cursor: String!
  }

  type PageInfo {
    hasNextPage: Boolean!
    endCursor: String
  }

  type PhotoConnection {
    edges: [PhotoEdge!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  type Query {
    photos(first: Int = 50, after: String, since: DateTime): PhotoConnection!
    photo(id: ID!): Photo
  }
`;
