import React, { useState } from "react";
import Card from "../../components/ui/Card.jsx";
import Input from "../../components/ui/Input.jsx";
import Button from "../../components/ui/Button.jsx";
import { api } from "../../services/apiClient.js";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { NotebookPen } from "lucide-react";

export default function JournalPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const client = useQueryClient();

  const { data } = useQuery({
    queryKey: ["journal", "list"],
    queryFn: async () => {
      const res = await api.get("journals").json();
      return res.data;
    }
  });

  async function addEntry(e) {
    e.preventDefault();
    await api.post("journals", { json: { title, content } });
    setTitle(""); setContent("");
    client.invalidateQueries({ queryKey: ["journal", "list"] });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 space-y-6">
      <div className="pt-4 flex items-center gap-2">
        <NotebookPen className="text-white" />
        <h2 className="text-2xl font-bold">Journal</h2>
      </div>

      <Card>
        <form onSubmit={addEntry} className="space-y-3">
          <Input placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
          <textarea
            className="w-full min-h-[140px] rounded-lg bg-white border border-neutral-300 p-3 text-sm text-zinc-900 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Write your thoughts..."
            value={content}
            onChange={(e)=>setContent(e.target.value)}
          />
          <Button type="submit">Save Entry</Button>
        </form>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {(data || []).map((j) => (
          <Card key={j._id}>
            <div className="font-semibold">{j.title}</div>
            <div className="text-xs text-zinc-600">{new Date(j.createdAt).toLocaleString()}</div>
            <p className="mt-2 text-sm text-zinc-800 whitespace-pre-wrap">{j.content}</p>
          </Card>
        ))}
        {!data?.length && <div className="text-sm text-zinc-400">No entries yet.</div>}
      </div>
    </div>
  );
}