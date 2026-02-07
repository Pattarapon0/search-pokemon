"use client";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const uri =
  process.env.NEXT_PUBLIC_POKEMON_GRAPHQL_ENDPOINT ??
  "https://graphql-pokemon2.vercel.app/";

export const pokemonApolloClient = new ApolloClient({
  link: new HttpLink({ uri }),
  cache: new InMemoryCache({
    typePolicies: {
      Pokemon: {
        keyFields: ["id"],
      },
    },
  }),
});

