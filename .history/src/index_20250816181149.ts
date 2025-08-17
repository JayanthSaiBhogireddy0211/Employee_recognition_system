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

  type Team {
    id: ID!
    name: String!
  }

  type Employee {
    id: ID!
    name: String!
    email: String!
    role: Role!
    team: Team!
  }

  type Query {
    hello: String
    employees: [Employee!]!
    teams: [Team!]!
  }
`;
