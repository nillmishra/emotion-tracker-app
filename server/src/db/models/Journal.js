import { Schema, model, Types } from "mongoose";

const JournalSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", index: true },
    title: { type: String, required: true },
    contentEnc: { type: String, required: true },
    iv: { type: String, required: true }
  },
  { timestamps: true }
);

JournalSchema.index({ userId: 1, createdAt: -1 });
export const Journal = model("Journal", JournalSchema);