import type { AuthChecker } from "type-graphql";
import type { Context } from "./context";
import { unauthenticated } from "./errors";

export const authChecker: AuthChecker<Context> = ({ context }) => {
  if (!context.userId) {
    throw unauthenticated();
  }
  return true;
};
