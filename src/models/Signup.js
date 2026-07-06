import mongoose, { Schema } from "mongoose";

const SignupSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    confirmPassword: { type: String, required: true },
  },
  { timestamps: true }
);

// Prevent OverwriteModelError on hot reload
export default mongoose.models.Signup ||
  mongoose.model("Signup", SignupSchema);
