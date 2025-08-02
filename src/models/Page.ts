import mongoose, { Schema, Document, Model } from "mongoose";

export interface IPage extends Document {
  title: string;
  slug: string;
  content: string; // markdown
  parentId?: mongoose.Types.ObjectId | null;
  tags: string[];
  summary?: string;
  embedding?: number[];
  createdBy: string; // GitHub username or user id
  createdAt: Date;
  updatedAt: Date;
}

const PageSchema = new Schema<IPage>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    parentId: { type: Schema.Types.ObjectId, ref: "Page", default: null },
    tags: { type: [String], default: [] },
    summary: { type: String },
    embedding: { type: [Number] },
    createdBy: { type: String, required: true },
  },
  { timestamps: true }
);

// Avoid recompiling model upon hot reload.
export const Page: Model<IPage> =
  mongoose.models.Page || mongoose.model<IPage>("Page", PageSchema);
