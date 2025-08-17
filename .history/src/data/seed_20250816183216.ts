// src/data/seed.ts
export type Team = { id: string; name: string };
export type Employee = {
  id: string;
  name: string;
  email: string;
  role: "EMPLOYEE" | "MANAGER" | "HR" | "LEAD";
  teamId: string;
};

export const teams: Team[] = [
  { id: "t1", name: "Engineering" },
  { id: "t2", name: "HR" },
  { id: "t3", name: "Design" },
];

export const employees: Employee[] = [
  { id: "e1", name: "Ava Patel",   email: "ava@acme.com",   role: "LEAD",     teamId: "t1" },
  { id: "e2", name: "Liam Chen",   email: "liam@acme.com",  role: "MANAGER",  teamId: "t1" },
  { id: "e3", name: "Ma// src/data/seed.ts

// ---- Types first (so we can use them below)
export type Team = { id: string; name: string };
export type Role = "EMPLOYEE" | "MANAGER" | "HR" | "LEAD";
export type Employee = {
  id: string;
  name: string;
  email: string;
  role: Role;
  teamId: string;
};

// ---- Seed data (only ONE teams array and ONE employees array)
export const teams: Team[] = [
  { id: "t1", name: "Engineering" },
  { id: "t2", name: "HR" },
  { id: "t3", name: "Design" },
];

export const employees: Employee[] = [
  { id: "e1", name: "Ava Patel",  email: "ava@acme.com",  role: "LEAD",     teamId: "t1" },
  { id: "e2", name: "Liam Chen",  email: "liam@acme.com", role: "MANAGER",  teamId: "t1" },
  { id: "e3", name: "Maya Singh", email: "maya@acme.com", role: "EMPLOYEE", teamId: "t1" },
  { id: "e4", name: "Noah Davis", email: "noah@acme.com", role: "HR",       teamId: "t2" },
  { id: "e5", name: "Ivy Gomez",  email: "ivy@acme.com",  role: "EMPLOYEE", teamId: "t3" },
];

// ---- Placeholder for recognitions (we’ll fill later)
export type Recognition = {
  id: string;
  senderId: string | null;      // null when ANONYMOUS
  receiverId: string;
  message: string;
  emoji?: string;
  visibility: "PUBLIC" | "PRIVATE" | "ANONYMOUS";
  keywords: string[];
  createdAt: string;
};

export const recognitions: Recognition[] = [];
ya Singh",  email: "maya@acme.com",  role: "EMPLOYEE", teamId: "t1" },
  { id: "e4", name: "Noah Davis",  email: "noah@acme.com",  role: "HR",       teamId: "t2" },
  { id: "e5", name: "Ivy Gomez",   email: "ivy@acme.com",   role: "EMPLOYEE", teamId: "t3" },
];

// recognitions will come later
export type Recognition = unknown;
export const recognitions: any[] = [];
