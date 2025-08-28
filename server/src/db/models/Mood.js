import { Schema, model, Types } from "mongoose";

const MoodSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", index: true },
    timestamp: { type: Date, default: Date.now, index: true },
    level: { type: Number, min: 0, max: 10, required: true },
    stress: { type: Number, min: 0, max: 10, default: 0 },
    tags: [{ type: String }],
    note: { type: String }
  },
  { timestamps: true }
);

MoodSchema.index({ userId: 1, timestamp: -1 });
export const Mood = model("Mood", MoodSchema);