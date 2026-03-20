'use client';

import { ApolloProvider } from '@apollo/client/react';
import { ApolloClient } from '@apollo/client';
import { HttpLink } from '@apollo/client';
import { InMemoryCache } from '@apollo/client';
import { graphql } from '../gql';

const client = new ApolloClient({
  link: new HttpLink({ uri: 'http://localhost:3002/graphql' }),
  cache: new InMemoryCache(),
});

export default function GraphQlProvider({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>

  );
}