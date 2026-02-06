import mongoose from "mongoose";

const YogaClassSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  schedule: {
    type: String, // e.g. "Every Monday @ 6 PM"
    required: true,
  },
  instructor: {
    type: String,
    default: "Dr. Shehani",
  },
  description: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.YogaClass || mongoose.model("YogaClass", YogaClassSchema);