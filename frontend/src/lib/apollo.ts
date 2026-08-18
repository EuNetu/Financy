import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ErrorLink } from "@apollo/client/link/error";
import { CombinedGraphQLErrors } from "@apollo/client/errors";

export const TOKEN_KEY = "financy.token";

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_BACKEND_URL,
});

const authLink = new SetContextLink((prevContext) => {
  const token = localStorage.getItem(TOKEN_KEY);
  return {
    headers: {
      ...prevContext.headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

// Token expirado/inválido: limpa a sessão e volta para o login
const errorLink = new ErrorLink(({ error }) => {
  if (
    CombinedGraphQLErrors.is(error) &&
    error.errors.some((item) => item.extensions?.code === "UNAUTHENTICATED") &&
    localStorage.getItem(TOKEN_KEY) !== null
  ) {
    localStorage.removeItem(TOKEN_KEY);
    window.location.assign("/");
  }
});

export const client = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});
