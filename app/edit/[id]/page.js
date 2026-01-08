import { updateNote } from "../../actions";
import Note from "@/models/Note";
import mongoose from "mongoose";
import { redirect } from "next/navigation";

export default async function EditPage({ params }) {
  const { id } = await params; 
  
  if (!mongoose.connection.readyState) {
    await mongoose.connect(process.env.MONGODB_URI);
  }
  
  const note = await Note.findById(id);

  if (!note) redirect("/");

  return (
    <main className="p-8 max-w-2xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Edit Note</h1>
      <form action={updateNote.bind(null, id)} className="bg-white p-6 rounded shadow-md flex flex-col gap-4">
        <input name="title" defaultValue={note.title} className="border p-2 rounded text-black font-bold" required />
        <textarea name="content" defaultValue={note.content} className="border p-2 rounded text-black h-40" required />
        <div className="flex gap-4">
          <button type="submit" className="bg-green-600 text-white p-2 rounded font-bold flex-1 hover:bg-green-700">
            Update Note
          </button>
          <a href="/" className="bg-gray-300 p-2 rounded text-center flex-1 hover:bg-gray-400">Cancel</a>
        </div>
      </form>
    </main>
  );
}