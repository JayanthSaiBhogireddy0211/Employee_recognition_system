// src/resolvers/types/Recognition.ts
import { getEmployee, getTeam } from "../../data/db";

export default {
  sender: (rec: { senderId: string | null, visibility: "PUBLIC" | "PRIVATE" | "ANONYMOUS" }) => {
    // hide sender when ANONYMOUS
    if (rec.visibility === "ANONYMOUS") return null;
    return rec.senderId ? getEmployee(rec.senderId) : null;
  },
  receiver: (rec: { receiverId: string }) => getEmployee(rec.receiverId),
  senderTeam:  (rec: { senderId: string | null }) => rec.senderId ? getTeam(getEmployee(rec.senderId!)?.teamId || "") : null,
  receiverTeam:(rec: { receiverId: string }) => getTeam(getEmployee(rec.receiverId!)?.teamId || ""),
};
