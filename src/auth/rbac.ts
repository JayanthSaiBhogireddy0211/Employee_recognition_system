// src/auth/rbac.ts
import { getEmployee } from "../data/db";

export const canSendRecognition = (userId: string | null) => !!userId;

export const canViewRecognition = (userId: string | null, rec: {
  visibility: "PUBLIC" | "PRIVATE" | "ANONYMOUS";
  senderId: string | null;
  receiverId: string;
}) => {
  if (rec.visibility === "PUBLIC" || rec.visibility === "ANONYMOUS") return true;

  // PRIVATE: sender, receiver, MANAGER or HR can see
  if (!userId) return false;
  if (userId === rec.senderId || userId === rec.receiverId) return true;

  const me = getEmployee(userId);
  return me ? (me.role === "MANAGER" || me.role === "HR" || me.role === "LEAD") : false;
};
