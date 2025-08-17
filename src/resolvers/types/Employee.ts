// src/resolvers/types/Employee.ts
import { getTeam } from "../../data/db";

export default {
  // resolve the nested team field from teamId
  team: (employee: { teamId: string }) => getTeam(employee.teamId),
};
