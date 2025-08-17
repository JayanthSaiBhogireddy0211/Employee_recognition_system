import gql from "graphql-tag";

export const typeDefs = gql`
  "Employee role in the company"
  enum Role {
    EMPLOYEE
    MANAGER
    HR
    LEAD
  }

  "Who can see a recognition"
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

  type Recognition {
    id: ID!
    sender: Employee        # null when ANONYMOUS
    receiver: Employee!
    message: String!
    emoji: String
    visibility: Visibility!
    keywords: [String!]!
    createdAt: String!
    senderTeam: Team
    receiverTeam: Team
  }

  input RecognitionsFilter {
    teamId: ID
    keyword: String
    receiverId: ID
    senderId: ID
    visibility: Visibility
  }

  input SendRecognitionInput {
    receiverId: ID!
    message: String!
    emoji: String
    visibility: Visibility!
    keywords: [String!]
  }

  type Query {
    hello: String
    employees: [Employee!]!
    teams: [Team!]!
    employee(id: ID!): Employee
    team(id: ID!): Team
    recognition(id: ID!): Recognition
    recognitions(filter: RecognitionsFilter): [Recognition!]!
  }

  type Mutation {
    sendRecognition(input: SendRecognitionInput!): Recognition!
  }

  # (optional bonus) real-time
  type Subscription {
    recognitionReceived(receiverId: ID!): Recognition!
  }
`;
