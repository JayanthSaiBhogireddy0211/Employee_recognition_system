// ---- Teams ----
export type Team = {
  id: string;
  name: string;
};

export const teams: Team[] = [
  { id: "t1", name: "Engineering" },
  { id: "t2", name: "HR" },
  { id: "t3", name: "Design" },
];

// ---- Employees ----
export type Employee = {
  id: string;
  name: string;
  email: string;
  role: "EMPLOYEE" | "MANAGER" | "HR" | "LEAD";
  teamId: string;
};

export const employees: Employee[] = [
  { id: "e1", name: "Ava Patel", email: "ava@acme.com", role: "EMPLOYEE", teamId: "t1" },
  { id: "e2", name: "Liam Chen", email: "liam@acme.com", role: "MANAGER", teamId: "t1" },
  { id: "e3", name: "Maya Singh", email: "maya@acme.com", role: "HR", teamId: "t2" },
  { id: "e4", name: "Noah Davis", email: "noah@acme.com", role: "EMPLOYEE", teamId: "t3" },
  { id: "e5", name: "Ivy Gomez", email: "ivy@acme.com", role: "LEAD", teamId: "t3" },
];

// ---- Recognitions (placeholder) ----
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
