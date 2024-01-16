import { ApolloClient, InMemoryCache } from "@apollo/client";

const createApolloClient = () => {
  return new ApolloClient({
    uri: "https://site.dimetechgroup.com/api",
    headers: {
      Authorization: 'Bearer TPN8CQc6y18hlgyWC1YQI7l0x_KzvsS7',
    },
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;