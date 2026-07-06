import mongoose, { Schema } from "mongoose";

const ContactFormSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    department: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

// Prevent OverwriteModelError on hot reload
export default mongoose.models.ContactForm ||
  mongoose.model("ContactForm", ContactFormSchema);
