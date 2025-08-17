import { listEmployees, listTeams, listRecognitions, getEmployee, getTeam, getRecognition } from "../data/db";
import { canViewRecognition } from "../auth/rbac";
import type { Context } from "../auth/context";

export default {
  hello: () => "Hello world!",
  employees: () => listEmployees(),
  teams: () => listTeams(),
  employee: (_: any, { id }: { id: string }) => getEmployee(id),
  team: (_: any, { id }: { id: string }) => getTeam(id),
  recognition: (_: any, { id }: { id: string }, ctx: Context) => {
    const r = getRecognition(id);
    if (!r) return null;
    return canViewRecognition(ctx.userId, r) ? r : null;
  },
  recognitions: (_: any, { filter }: any, ctx: Context) => {
    return listRecognitions(filter).filter(r => canViewRecognition(ctx.userId, r));
  },
};
