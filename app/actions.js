"use server"
import mongoose from "mongoose";
import Note from "@/models/Note";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  await mongoose.connect(process.env.MONGODB_URI);
}

export async function addNote(formData) {
  await connectDB();
  await Note.create({
    title: formData.get("title"),
    content: formData.get("content"),
  });
  revalidatePath("/");
}

export async function deleteNote(id) {
  await connectDB();
  await Note.findByIdAndDelete(id);
  revalidatePath("/");
}

export async function updateNote(id, formData) {
  await connectDB();
  const title = formData.get("title");
  const content = formData.get("content");
  await Note.findByIdAndUpdate(id, { title, content });
  revalidatePath("/");
    redirect("/");
}