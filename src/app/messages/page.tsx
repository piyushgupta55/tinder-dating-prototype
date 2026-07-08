"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  Flame,
  MessageCircle,
  Users,
  User as UserIcon,
  Briefcase,
  Search,
  Plus,
  Camera,
  Star
} from "lucide-react";

interface StoryItem {
  id: string;
  name: string;
  image: string;
  hasStory: boolean;
  isMyStory?: boolean;
}

interface ChatItem {
  id: string;
  name: string;
  image: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  isTyping?: boolean;
  isOnline?: boolean;
  isPhoto?: boolean;
}

export default function MessagesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [workModeActive, setWorkModeActive] = useState<boolean>(false);

  const stories: StoryItem[] = [
    { id: "me", name: "My Story", image: "/images/jamie.png", hasStory: true, isMyStory: true },
    { id: "alex", name: "Alex", image: "/images/alex.png", hasStory: true },
    { id: "mason", name: "Mason", image: "/images/mason.png", hasStory: true },
    { id: "chris", name: "Chris", image: "/images/alex.png", hasStory: true },
    { id: "leo", name: "Leo", image: "/images/jamie.png", hasStory: true },
  ];

  const chats: ChatItem[] = [
    {
      id: "alex",
      name: "Alex",
      image: "/images/alex.png",
      lastMessage: "Hey! How's your day going?",
      time: "Just now",
      unreadCount: 2,
      isOnline: true,
    },
    {
      id: "mason",
      name: "Mason",
      image: "/images/mason.png",
      lastMessage: "Photo",
      time: "9:58 AM",
      unreadCount: 1,
      isPhoto: true,
    },
    {
      id: "chris",
      name: "Chris",
      image: "/images/alex.png",
      lastMessage: "That sounds fun 😁",
      time: "9:41 AM",
      unreadCount: 0,
    },
    {
      id: "noah",
      name: "Noah",
      image: "/images/jamie.png",
      lastMessage: "Typing...",
      time: "Yesterday",
      unreadCount: 0,
      isTyping: true,
    },
  ];

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 bg-[#09090b] text-white min-h-screen pb-24 relative flex flex-col items-center">
      {/* Work Mode Screen */}
      {workModeActive && (
        <div className="fixed inset-0 z-50 bg-[#0c0d12] flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="w-full max-w-sm space-y-6">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Briefcase className="h-12 w-12 text-emerald-400" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-emerald-400">Work Mode Active</h2>
            <p className="text-zinc-400 text-sm">Redirecting you to corporate-safe portal...</p>
            <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-500">bbc.com</div>
            <button onClick={() => setWorkModeActive(false)} className="mt-4 px-6 py-2.5 rounded-xl bg-zinc-800 text-xs font-semibold text-white">Cancel</button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="w-full max-w-md sticky top-0 z-30 bg-[#09090b]/95 border-b border-zinc-900 backdrop-blur-md px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">Chats</h1>
        <button
          onClick={() => setWorkModeActive(true)}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
        >
          <Briefcase className="h-4 w-4" />
        </button>
      </header>

      {/* Search Messages */}
      <section className="w-full max-w-md px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121217] border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-purple-500 placeholder-zinc-500"
          />
        </div>
      </section>

      {/* Stories list */}
      <section className="w-full max-w-md px-4 py-2">
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
          {stories.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0">
              <div className="relative">
                <div className={`h-15 w-15 rounded-full p-[2px] flex items-center justify-center border-2 ${
                  story.isMyStory ? "border-zinc-800 border-dashed" : "border-purple-500 shadow-purple-500/25"
                }`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={story.image} alt={story.name} className="h-full w-full object-cover rounded-full border border-[#09090b]" />
                </div>
                {story.isMyStory && (
                  <span className="absolute bottom-0 right-0 h-5 w-5 bg-purple-600 rounded-full border border-[#09090b] flex items-center justify-center">
                    <Plus className="h-3 w-3 text-white" />
                  </span>
                )}
              </div>
              <span className="text-[10px] text-zinc-400 font-medium">{story.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <section className="w-full max-w-md px-4 py-3 flex gap-2">
        <button className="bg-purple-600 px-4 py-1.5 rounded-xl text-xs font-semibold">All</button>
        <button className="bg-[#121217] border border-zinc-800 text-zinc-400 px-4 py-1.5 rounded-xl text-xs font-semibold">Unread</button>
        <button className="bg-[#121217] border border-zinc-800 text-zinc-400 px-4 py-1.5 rounded-xl text-xs font-semibold">Favorites</button>
      </section>

      {/* Chat Lists */}
      <section className="w-full max-w-md px-4 space-y-2">
        {filteredChats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => alert(`Opening chat window for ${chat.name}!`)}
            className="flex items-center justify-between p-3.5 bg-[#121217] border border-zinc-900 rounded-xl hover:border-purple-500/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={chat.image} alt={chat.name} className="h-12 w-12 rounded-full object-cover border border-zinc-800" />
                {chat.isOnline && (
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 bg-emerald-500 rounded-full border-2 border-[#121217]" />
                )}
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-1">
                  {chat.name}
                </h3>
                <div className="flex items-center gap-1 text-xs">
                  {chat.isPhoto && <Camera className="h-3 w-3 text-purple-400" />}
                  <span className={`${chat.isTyping ? "text-purple-400 font-bold" : "text-zinc-400"}`}>
                    {chat.lastMessage}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <span className="text-[10px] text-zinc-500 font-medium">{chat.time}</span>
              <div className="flex items-center gap-1.5">
                {chat.unreadCount > 0 && (
                  <span className="bg-purple-600 h-4.5 w-4.5 rounded-full text-[9px] font-extrabold text-white flex items-center justify-center shadow-md shadow-purple-500/25">
                    {chat.unreadCount}
                  </span>
                )}
                <Star className="h-3.5 w-3.5 text-zinc-700 hover:text-yellow-500" />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#09090b]/90 border-t border-zinc-900 backdrop-blur-md py-3 px-4">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <Compass className="h-5 w-5" />
            <span className="text-[10px] font-medium">Discover</span>
          </Link>
          <Link href="/winks" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <Flame className="h-5 w-5" />
            <span className="text-[10px] font-medium">Winks</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center gap-1 text-purple-400 relative">
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-1 right-2 h-4 w-4 bg-purple-500 text-[9px] font-bold flex items-center justify-center rounded-full">
              3
            </span>
            <span className="text-[10px] font-medium">Messages</span>
          </Link>
          <Link href="/friends" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <Users className="h-5 w-5" />
            <span className="text-[10px] font-medium">Friends</span>
          </Link>
          <Link href="/profile/jamie" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <UserIcon className="h-5 w-5" />
            <span className="text-[10px] font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
