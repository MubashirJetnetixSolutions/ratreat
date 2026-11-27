"use client";

import React, { useState } from "react";
import {
  Inbox,
  FileText,
  Send,
  Trash2,
  Archive,
  AlertOctagon,
  FolderInput,
  Tag,
  MoreVertical,
  Star,
  ChevronDown,
  X,
  Bold,
  Italic,
  Link2,
  List,
  ListOrdered,
  AlignLeft,
  AlignRight,
  Image as ImageIcon,
  Quote,
  Table,
  Video,
  Undo2,
  Redo2,
  ArrowLeft,
} from "lucide-react";

type FolderKey = "Inbox" | "Draft" | "Sent Mail" | "Trash";

interface EmailItem {
  id: string;
  folder: FolderKey;
  sender: string;
  subject: string;
  snippet: string;
  date: string;
  tag?: { label: string; bg: string; text: string };
  unread?: boolean;
  starred?: boolean;
  checked?: boolean;
}

const INITIAL_EMAILS: EmailItem[] = [
  {
    id: "em-1",
    folder: "Inbox",
    sender: "Peter, me (3)",
    subject: "Hello",
    snippet:
      "Trip home from Colombo has been arranged, then Jenna will come get me from Stockholm. :)",
    date: "Mar 6",
    checked: true,
    starred: false,
  },
  {
    id: "em-2",
    folder: "Inbox",
    sender: "me, Susanna (7)",
    subject: "Since you asked... and i'm inconceivably bored at the train station",
    snippet: "Alright thanks. I'll have to re-book that someh...",
    date: "Mar. 6",
    tag: { label: "Freelance", bg: "#FFF5E6", text: "#FFA014" },
  },
  {
    id: "em-3",
    folder: "Inbox",
    sender: "Web Support Dennis",
    subject: "Re: New mail settings",
    snippet: "Will you answer him asap?",
    date: "Mar 7",
  },
  {
    id: "em-4",
    folder: "Inbox",
    sender: "me, Peter (2)",
    subject: "Off on Thursday",
    snippet:
      "Eff that place, you might as well stay here with us instead! Sent from my iPhone 4 4 mar 2014 at 5...",
    date: "Mar 4",
    tag: { label: "Support", bg: "#EFF6FF", text: "#3B82F6" },
  },
  {
    id: "em-5",
    folder: "Inbox",
    sender: "Medium",
    subject: "This Week's Top Stories",
    snippet:
      "Our top pick for you on Medium this week The Man Who Destroyed America's Ego",
    date: "Feb 28",
    tag: { label: "Social", bg: "#EEF2FF", text: "#635BFF" },
  },
  {
    id: "em-6",
    folder: "Inbox",
    sender: "Death to Stock",
    subject: "Montly High-Res Photos",
    snippet:
      "To create this month's pack, we hosted a party with local musician Jared Mahone here in Columbu...",
    date: "Feb 28",
  },
  {
    id: "em-7",
    folder: "Inbox",
    sender: "Randy, me (5)",
    subject: "Last pic over my village",
    snippet:
      "Yeah i'd like that! Do you remember the video you showed me of your train ride between ...",
    date: "5:01 am",
    unread: true,
    tag: { label: "Family", bg: "#E6F7F9", text: "#00A8B5" },
  },
  {
    id: "em-8",
    folder: "Inbox",
    sender: "Andrew Zimmer",
    subject: "Mochila Beta: Subscription Confirmed",
    snippet:
      "You've been confirmed! Welcome to the ruling class of the inbox. For your records, h...",
    date: "Mar 8",
  },
  {
    id: "em-9",
    folder: "Inbox",
    sender: "Infinity HR",
    subject: "Sveriges Hetaste sommarjobb",
    snippet:
      'Hej Nicklas Sandell! Vi vill bjuda in dig till "First tour 2014", ett rekryteringsevent som erbjud...',
    date: "Mar 8",
  },
  {
    id: "em-10",
    folder: "Inbox",
    sender: "Revibe",
    subject: "Weekend on Revibe",
    snippet:
      "Today's Friday and we thought maybe you want some music inspiration for the weekend. Here...",
    date: "Feb 27",
    tag: { label: "Friends", bg: "#FEE2E2", text: "#F24E4E" },
  },
  {
    id: "em-11",
    folder: "Inbox",
    sender: "Erik, me (5)",
    subject: "Regarding our meeting",
    snippet: "That's great, see you on Thursday!",
    date: "Feb 24",
  },
  {
    id: "em-12",
    folder: "Inbox",
    sender: "KanbanFlow",
    subject: "Task assigned: Clone ARP's website",
    snippet:
      "You have been assigned a task by Alex@Work on the board Web.",
    date: "Feb 24",
    tag: { label: "Social", bg: "#EEF2FF", text: "#635BFF" },
  },
  {
    id: "em-13",
    folder: "Inbox",
    sender: "Tobias Berggren",
    subject: "Let's go fishing!",
    snippet:
      "Hey, You wanna join me and Fred at the lake tomorrow? It'll be awesome.",
    date: "Feb 23",
  },
];

const FOLDERS: { key: FolderKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "Inbox", label: "Inbox", icon: Inbox },
  { key: "Draft", label: "Draft", icon: FileText },
  { key: "Sent Mail", label: "Sent Mail", icon: Send },
  { key: "Trash", label: "Trash", icon: Trash2 },
];

export default function EmailPage() {
  const [emails, setEmails] = useState<EmailItem[]>(INITIAL_EMAILS);
  const [activeFolder, setActiveFolder] = useState<FolderKey>("Inbox");
  const [selectedEmail, setSelectedEmail] = useState<EmailItem | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"folder" | "tag" | "more" | null>(null);
  const [actionToast, setActionToast] = useState<string | null>(null);

  const [composeTo, setComposeTo] = useState("");
  const [composeSubject, setComposeSubject] = useState("");
  const [composeBody, setComposeBody] = useState("");

  const folderEmails = emails.filter((e) => e.folder === activeFolder);
  const inboxCount = emails.filter((e) => e.folder === "Inbox").length;

  const toggleCheck = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, checked: !e.checked } : e))
    );
  };

  const toggleStar = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e))
    );
  };

  const moveCheckedToTrash = () => {
    setEmails((prev) =>
      prev.map((e) =>
        e.checked && e.folder === activeFolder
          ? { ...e, folder: "Trash", checked: false }
          : e
      )
    );
  };

  const showToast = (msg: string) => {
    setActionToast(msg);
    setTimeout(() => setActionToast(null), 2000);
  };

  const applyTagToChecked = (label: string) => {
    const tagColors: Record<string, { bg: string; text: string }> = {
      Updates: { bg: "#E6F7F9", text: "#00A8B5" },
      Social: { bg: "#EEF2FF", text: "#635BFF" },
      "Team Manage": { bg: "#FFF5E6", text: "#FFA014" },
    };
    const style = tagColors[label] || { bg: "#E6F7F9", text: "#00A8B5" };
    setEmails((prev) =>
      prev.map((e) =>
        e.checked && e.folder === activeFolder
          ? { ...e, tag: { label, ...style } }
          : e
      )
    );
    setOpenDropdown(null);
    showToast(`Applied "${label}"`);
  };

  const handleMoreAction = (action: string) => {
    if (action === "Mark as Unread") {
      setEmails((prev) =>
        prev.map((e) =>
          e.checked && e.folder === activeFolder ? { ...e, unread: true } : e
        )
      );
    } else if (action === "Add Star") {
      setEmails((prev) =>
        prev.map((e) =>
          e.checked && e.folder === activeFolder ? { ...e, starred: true } : e
        )
      );
    }
    setOpenDropdown(null);
    showToast(action);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composeTo.trim() && !composeSubject.trim()) return;
    const newMsg: EmailItem = {
      id: `em-${Date.now()}`,
      folder: "Sent Mail",
      sender: `To: ${composeTo.trim() || "Recipient"}`,
      subject: composeSubject.trim() || "(No Subject)",
      snippet: composeBody.trim() || "Message sent.",
      date: "Just now",
    };
    setEmails((prev) => [newMsg, ...prev]);
    setComposeTo("");
    setComposeSubject("");
    setComposeBody("");
    setComposeOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="bg-white rounded-2xl px-5 py-3.5 border border-[#EEF0F4] flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[#1E293B]">Email</h2>
        <span className="text-xs text-[#64748B]">
          {activeFolder} ({folderEmails.length})
        </span>
      </div>

      {/* Main Email Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Folder Sidebar */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-4 border border-[#EEF0F4] space-y-3">
          <button
            type="button"
            onClick={() => setComposeOpen(true)}
            className="w-full bg-[#00A8B5] hover:bg-[#00939F] text-white text-[13px] font-medium py-2.5 px-4 rounded-xl transition-colors cursor-pointer shadow-xs"
          >
            Compose
          </button>

          <nav className="space-y-1 pt-1">
            {FOLDERS.map((folder) => {
              const Icon = folder.icon;
              const active = activeFolder === folder.key;
              return (
                <button
                  key={folder.key}
                  type="button"
                  onClick={() => {
                    setActiveFolder(folder.key);
                    setSelectedEmail(null);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-[13px] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#EEF9FB] text-[#00A8B5] font-medium"
                      : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#1E293B]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{folder.label}</span>
                  </span>
                  {folder.key === "Inbox" && (
                    <span className="text-xs font-semibold text-[#00A8B5]">
                      ({inboxCount > 13 ? inboxCount : 18})
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Email List / Reader */}
        <div className="lg:col-span-9 bg-white rounded-2xl p-4 sm:p-5 border border-[#EEF0F4]">
          {selectedEmail ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F1F3F6]">
                <button
                  type="button"
                  onClick={() => setSelectedEmail(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#00A8B5] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to {activeFolder}
                </button>
                <span className="text-xs text-[#64748B]">
                  {selectedEmail.date}
                </span>
              </div>

              <div>
                <h3 className="text-[16px] font-semibold text-[#1E293B]">
                  {selectedEmail.subject}
                </h3>
                <p className="text-xs text-[#64748B] mt-1">
                  From:{" "}
                  <strong className="text-[#334155]">
                    {selectedEmail.sender}
                  </strong>
                </p>
              </div>

              <div className="py-4 text-[13px] text-[#334155] leading-relaxed border-t border-[#F1F3F6]">
                {selectedEmail.snippet}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Action Toolbar */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg overflow-hidden bg-[#00A8B5] text-white">
                  <button
                    type="button"
                    className="p-2 hover:bg-[#00939F] transition-colors cursor-pointer"
                    title="Archive"
                  >
                    <Archive className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    className="p-2 hover:bg-[#00939F] border-l border-white/20 transition-colors cursor-pointer"
                    title="Report Spam"
                  >
                    <AlertOctagon className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={moveCheckedToTrash}
                    className="p-2 hover:bg-[#00939F] border-l border-white/20 transition-colors cursor-pointer"
                    title="Delete Selected"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Folder Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === "folder" ? null : "folder")
                    }
                    className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <FolderInput className="w-3.5 h-3.5" />
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  {openDropdown === "folder" && (
                    <div className="absolute left-0 mt-1.5 w-40 rounded-xl bg-white border border-[#EEF0F4] shadow-lg py-1.5 z-30 text-xs text-[#334155]">
                      {["Updates", "Social", "Team Manage"].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => applyTagToChecked(item)}
                          className="w-full px-3.5 py-2 text-left hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors cursor-pointer"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tag / Label Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === "tag" ? null : "tag")
                    }
                    className="inline-flex items-center gap-1.5 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  {openDropdown === "tag" && (
                    <div className="absolute left-0 mt-1.5 w-40 rounded-xl bg-white border border-[#EEF0F4] shadow-lg py-1.5 z-30 text-xs text-[#334155]">
                      {["Updates", "Social", "Team Manage"].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => applyTagToChecked(item)}
                          className="w-full px-3.5 py-2 text-left hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors cursor-pointer"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* More Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === "more" ? null : "more")
                    }
                    className="inline-flex items-center gap-1 bg-[#00A8B5] hover:bg-[#00939F] text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>More</span>
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>

                  {openDropdown === "more" && (
                    <div className="absolute left-0 mt-1.5 w-44 rounded-xl bg-white border border-[#EEF0F4] shadow-lg py-1.5 z-30 text-xs text-[#334155]">
                      {[
                        "Mark as Unread",
                        "Mark as Important",
                        "Add to Tasks",
                        "Add Star",
                        "Mute",
                      ].map((action) => (
                        <button
                          key={action}
                          type="button"
                          onClick={() => handleMoreAction(action)}
                          className="w-full px-3.5 py-2 text-left hover:bg-[#EEF9FB] hover:text-[#00A8B5] transition-colors cursor-pointer"
                        >
                          {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {actionToast && (
                  <span className="text-xs font-medium text-[#00A8B5] ml-2">
                    ✓ {actionToast}
                  </span>
                )}
              </div>

              {/* Email Rows */}
              {folderEmails.length === 0 ? (
                <div className="py-12 text-center text-xs text-[#64748B]">
                  No messages in {activeFolder}.
                </div>
              ) : (
                <div className="divide-y divide-[#F1F3F6] border border-[#F1F3F6] rounded-xl overflow-hidden">
                  {folderEmails.map((email) => (
                    <div
                      key={email.id}
                      onClick={() => setSelectedEmail(email)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 text-[12.5px] transition-colors cursor-pointer ${
                        email.unread
                          ? "bg-[#F8FAFC] font-semibold text-[#1E293B]"
                          : "bg-white hover:bg-[#FAFBFD] text-[#334155]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={!!email.checked}
                        onClick={(e) => e.stopPropagation()}
                        onChange={() => toggleCheck(email.id)}
                        className="w-3.5 h-3.5 rounded accent-[#00A8B5] shrink-0 cursor-pointer"
                      />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(email.id);
                        }}
                        className="shrink-0 text-[#94A3B8] hover:text-[#FFA014] cursor-pointer"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            email.starred
                              ? "fill-[#FFA014] text-[#FFA014]"
                              : ""
                          }`}
                        />
                      </button>

                      <span className="w-36 sm:w-44 truncate shrink-0">
                        {email.sender}
                      </span>

                      <div className="flex-1 min-w-0 flex items-center gap-2 truncate">
                        {email.tag && (
                          <span
                            style={{
                              backgroundColor: email.tag.bg,
                              color: email.tag.text,
                            }}
                            className="px-2 py-0.5 rounded text-[10px] font-semibold shrink-0"
                          >
                            {email.tag.label}
                          </span>
                        )}
                        <span className="truncate">
                          <span>{email.subject}</span>
                          <span className="text-[#64748B] font-normal">
                            {" "}
                            – {email.snippet}
                          </span>
                        </span>
                      </div>

                      <span className="text-[11px] text-[#64748B] shrink-0 ml-2">
                        {email.date}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* New Message Compose Modal (Image 2) */}
      {composeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl border border-[#EEF0F4]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1E293B]">
                New Message
              </h3>
              <button
                type="button"
                onClick={() => setComposeOpen(false)}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center text-[#64748B] hover:text-[#1E293B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-3">
              <input
                type="text"
                required
                value={composeTo}
                onChange={(e) => setComposeTo(e.target.value)}
                placeholder="To"
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />

              <input
                type="text"
                required
                value={composeSubject}
                onChange={(e) => setComposeSubject(e.target.value)}
                placeholder="Subject"
                className="w-full rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm text-[#1E293B] focus:outline-none focus:border-[#00A8B5]"
              />

              <div className="rounded-lg border border-[#E2E8F0] overflow-hidden">
                {/* Editor Toolbar */}
                <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 bg-[#FAFBFD] border-b border-[#E2E8F0] text-[#475569]">
                  <span className="inline-flex items-center gap-1 text-xs font-medium pr-2 border-r border-[#E2E8F0]">
                    Paragraph <ChevronDown className="w-3 h-3" />
                  </span>
                  {[
                    Bold,
                    Italic,
                    Link2,
                    List,
                    ListOrdered,
                    AlignLeft,
                    AlignRight,
                    ImageIcon,
                    Quote,
                    Table,
                    Video,
                    Undo2,
                    Redo2,
                  ].map((Icon, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="p-1 rounded hover:bg-[#E2E8F0]/60 transition-colors cursor-pointer"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>

                <textarea
                  rows={6}
                  value={composeBody}
                  onChange={(e) => setComposeBody(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#1E293B] focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-[#64748B] bg-[#F4F5F7] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-white bg-[#00A8B5] hover:bg-[#00939F] cursor-pointer"
                >
                  <span>Send</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
