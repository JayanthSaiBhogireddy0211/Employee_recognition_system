// src/resolvers/types/Employee.ts
import { getTeam } from "../../data/db";

export default {
  team: (employee: { teamId: string }) => getTeam(employee.teamId),
};
