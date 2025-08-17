// src/data/db.ts
import { teams, employees } from "./seed";

export const listTeams = () => teams;
export const getTeam = (id: string) => teams.find(t => t.id === id) || null;

export const listimport { teams, employees } from "./seed";

export const listTeams = () => teams;
export const getTeam = (id: string) => teams.find(t => t.id === id) || null;

export const listEmployees = () => employees;
export const getEmployee = (id: string) => employees.find(e => e.id === id) || null;
Employees = () => employees;
export const getEmployee = (id: string) => employees.find(e => e.id === id) || null;
