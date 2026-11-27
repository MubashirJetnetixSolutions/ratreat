"use client";

import React, { useState } from "react";
import { ClipboardList, SquarePen, Trash2, Plus, X } from "lucide-react";

interface NoteItem {
  id: number;
  text: string;
  timestamp: string;
}

const INITIAL_NOTES: NoteItem[] = [
  {
    id: 1,
    text: "Moved (Harrison) roof assessment task to completed.",
    timestamp: "Jun 08,2023 08:06",
  },
  {
    id: 2,
    text: "New Order placed on XYZ Platform",
    timestamp: "Jun 08,2023 06:56",
  },
  {
    id: 3,
    text: "Moved (Harrison) roof assessment task to completed.",
    timestamp: "Jun 08,2023 08:06",
  },
  {
    id: 4,
    text: "John just buy a product via coupon code",
    timestamp: "Jun 08,2023 06:56",
  },
  {
    id: 5,
    text: "John just buy a product via coupon code",
    timestamp: "Jun 08,2023 06:56",
  },
];

function formatNow(): string {
  const now = new Date();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const m = months[now.getMonth()];
  const d = String(now.getDate()).padStart(2, "0");
  const y = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${m} ${d},${y} ${hh}:${mm}`;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<NoteItem[]>(INITIAL_NOTES);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<NoteItem | null>(null);
  const [noteText, setNoteText] = useState("");

  const openCreateModal = () => {
    setEditingNote(null);
    setNoteText("");
    setModalOpen(true);
  };

  const openEditModal = (note: NoteItem) => {
    setEditingNote(note);
    setNoteText(note.text);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;

    if (editingNote) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNote.id ? { ...n, text: noteText.trim() } : n
        )
      );
    } else {
      setNotes((prev) => [
        {
          id: Date.now(),
          text: noteText.trim(),
          timestamp: formatNow(),
        },
        ...prev,
      ]);
    }
    setNoteText("");
    setEditingNote(null);
    setModalOpen(false);
  };

  const handleDelete = (id: number) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#EEF0F4] flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold text-[#1E293B]">
            View All Notes
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            {notes.length} {notes.length === 1 ? "note" : "notes"} recorded
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-[12.5px] font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer shadow-xs"
        >
          <Plus className="w-4 h-4" strokeWidth={2.2} />
          <span>Create Note</span>
        </button>
      </div>

      {/* Notes List Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4]">
        {notes.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#64748B]">
            No notes yet. Click &ldquo;Create Note&rdquo; to add one.
          </div>
        ) : (
          <div className="divide-y divide-[#F1F3F6]">
            {notes.map((note) => (
              <div
                key={note.id}
                className="flex items-center justify-between gap-4 py-3.5 px-2 hover:bg-[#FAFBFD] rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E6F7F9] text-[#00A8B5] flex items-center justify-center shrink-0">
                    <ClipboardList className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#1E293B] truncate sm:whitespace-normal">
                      {note.text}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {note.timestamp}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditModal(note)}
                    className="w-8 h-8 rounded-lg bg-[#00A8B5] hover:bg-[#00939F] text-white flex items-center justify-center transition-colors cursor-pointer"
                    title="Edit Note"
                  >
                    <SquarePen className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    className="w-8 h-8 rounded-lg bg-[#F24E4E] hover:bg-[#DC2626] text-white flex items-center justify-center transition-colors cursor-pointer"
                    title="Delete Note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Note Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1E293B]">
                {editingNote ? "Edit Note" : "Add Note"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <textarea
                rows={4}
                required
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write your note..."
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] cursor-pointer"
                >
                  {editingNote ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
