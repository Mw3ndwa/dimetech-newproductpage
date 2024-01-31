import { ApolloClient, InMemoryCache } from "@apollo/client";

// setting headers for the request
// https://www.phind.com/search?cache=ifczdtzodu1k0gea003h3jx8

const createApolloClient = () => {
  return new ApolloClient({
    uri: "https://site.dimetechgroup.com/api",
    cache: new InMemoryCache({
      dataIdFromObject: () => null,
    }),
  });
};

export default createApolloClient;
