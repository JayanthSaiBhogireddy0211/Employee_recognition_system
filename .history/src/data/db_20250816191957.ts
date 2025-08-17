// src/data/db.ts
import { teams, employees, recognitions } from "./seed";

export const listTeams = () => teams;
export const getTeam = (id: string) => teams.find(t => t.id === id) || null;

export const listEmployees = () => employees;
export const getEmployee = (id: string) => employees.find(e => e.id === id) || null;

export type RecognitionsFilter = {
  teamId?: string;
  keyword?: string;
  receiverId?: string;
  senderId?: string;
  visibility?: "PUBLIC" | "PRIVATE" | "ANONYMOUS";
};

export const listRecognitions = (filter: RecognitionsFilter = {}) => {
  let rows = [...recognitions];
  if (filter.receiverId) rows = rows.filter(r => r.receiverId === filter.receiverId);
  if (filter.senderId)   rows = rows.filter(r => r.senderId === filter.senderId);
  if (filter.visibility) rows = rows.filter(r => r.visibility === filter.visibility);
  if (filter.teamId)     rows = rows.filter(r => r.receiverId && getEmployee(r.receiverId!)?.teamId === filter.teamId);
  if (filter.keyword)    rows = rows.filter(r => r.keywords?.some(k => k.toLowerCase().includes(filter.keyword!.toLowerCase())));
  return rows;
};

export const getRecognition = (id: string) => recognitions.find(r => r.id === id) || null;

export const addRecognition = (rec: typeof recognitions[number]) => {
  recognitions.push(rec);
  return rec;
};
