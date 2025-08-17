// src/data/db.ts
import { teams, employees } from "./seed";

export const listTeams = () => teams;
export const getTeam = (id: string) => teams.find(t => t.id === id) || null;

export const listEmployees = () => employees;
export const getEmployee = (id: string) => employees.find(e => e.id === id) || null;
