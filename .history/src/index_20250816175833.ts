import { gql } from "apollo-server";

export const typeDefs = gql`
  enum Role {
    EMPLOYEE
    MANAGER
    HR
    LEAD
  }

  enum Visibility {
    PUBLIC
    PRIVATE
    ANONYMOUS
  }

  type Query {
    hello: String
  }
`;
