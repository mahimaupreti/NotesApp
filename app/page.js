import { addNote, deleteNote } from "./actions";
import Note from "@/models/Note";
import mongoose from "mongoose";

export default async function Home() {
  await mongoose.connect(process.env.MONGODB_URI);
  const notes = await Note.find().sort({ createdAt: -1 });

  return (
    <main className="p-8 max-w-2xl mx-auto bg-amber-200 min-h-screen">
<h1 className="text-3xl font-bold mb-8 text-center text-amber-700">  My Notes</h1>
      
      <form action={addNote} className="bg-white p-6 rounded shadow-md mb-8 flex flex-col gap-4">
        <input name="title" placeholder="Title" className="border p-2 rounded text-black" required />
        <textarea name="content" placeholder="Content" className="border p-2 rounded text-black h-24" required />
        <button className="bg-amber-600 text-white p-2 rounded font-bold hover:bg-amber-700">Save Note</button>
      </form>

   <div className="space-y-4">
  {notes.map((note) => (
    <div key={note._id} className="bg-white p-4 rounded shadow border-l-4 border-blue-500 flex justify-between">
      <div>
        <h2 className="font-bold text-lg text-black">{note.title}</h2>
        <p className="text-gray-600">{note.content}</p>
      </div>
      <div className="flex gap-4 items-center">
        {/* Using a link avoids the onClick Client Component error */}
        <a 
          href={`/edit/${note._id.toString()}`} 
          className="text-green-600 hover:underline font-medium"
        >
          Edit
        </a>

        <form action={deleteNote.bind(null, note._id.toString())}>
          <button className="text-red-500 hover:underline">Delete</button>
        </form>
      </div>
    </div>
  ))}
</div>
    </main>
  );
}