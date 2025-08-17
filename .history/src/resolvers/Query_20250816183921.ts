// src/resolvers/Query.ts
import { listEmployees, listTeams } from "../data/db";

export default {
  hello: () => "Hello world!",
  employees: () => listEmployees(),
  teams: () => listTeams(),
};
