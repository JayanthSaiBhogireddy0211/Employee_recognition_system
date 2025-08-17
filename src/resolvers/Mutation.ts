import { v4 as uuid } from "uuid";
import { addRecognition } from "../data/db";
import { canSendRecognition } from "../auth/rbac";
import type { Context } from "../auth/context";
// (optional bonus) import pubsub later for subscription

export default {
  sendRecognition: (_: any, { input }: any, ctx: Context) => {
    if (!canSendRecognition(ctx.userId)) {
      throw new Error("Not authenticated: set header x-user-id to a valid employee id");
    }

    const rec = {
      id: uuid(),
      senderId: ctx.userId,                  // will be null only if you change rules
      receiverId: input.receiverId,
      message: input.message,
      emoji: input.emoji || null,
      visibility: input.visibility,
      keywords: input.keywords || [],
      createdAt: new Date().toISOString(),
    };

    const saved = addRecognition(rec);

    // (optional bonus) publish to subscription here
    // pubsub.publish("RECOG", { recognitionReceived: saved, receiverId: saved.receiverId });

    return saved;
  },
};
