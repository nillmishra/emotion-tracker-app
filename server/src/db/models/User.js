import { Schema, model } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, index: true, unique: true, required: true },
    passwordHash: { type: String, required: true },
    roles: { type: [String], default: ["user"] }
  },
  { timestamps: true }
);

export const User = model("User", UserSchema);