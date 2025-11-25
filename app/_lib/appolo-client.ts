"use client";
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: process.env.NEXT_PUBLIC_BACKEND_URL, // change to deployed backend
    headers: {
      // For demo: make this "ADMIN" token if needed
      // authorization: `Bearer ${yourToken}`
    },
  }),
  cache: new InMemoryCache(),
});

export default client;
