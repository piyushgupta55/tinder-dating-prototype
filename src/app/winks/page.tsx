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
  ChevronRight
} from "lucide-react";

interface WinkItem {
  id: string;
  name: string;
  image: string;
  time: string;
  unread: boolean;
}

export default function WinksPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"received" | "sent">("received");
  const [workModeActive, setWorkModeActive] = useState<boolean>(false);

  const receivedWinks: WinkItem[] = [
    { id: "leo", name: "Leo", image: "/images/jamie.png", time: "Just now", unread: true },
    { id: "sam", name: "Sam", image: "/images/alex.png", time: "5m ago", unread: false },
    { id: "ethan", name: "Ethan", image: "/images/mason.png", time: "1h ago", unread: false },
    { id: "ryan", name: "Ryan", image: "/images/jamie.png", time: "2h ago", unread: false },
    { id: "tyler", name: "Tyler", image: "/images/alex.png", time: "3h ago", unread: false },
  ];

  const sentWinks: WinkItem[] = [
    { id: "alex", name: "Alex", image: "/images/alex.png", time: "10m ago", unread: false },
    { id: "mason", name: "Mason", image: "/images/mason.png", time: "1d ago", unread: false },
  ];

  const currentWinks = activeTab === "received" ? receivedWinks : sentWinks;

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
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-2/3 animate-pulse" />
            </div>
            <button onClick={() => setWorkModeActive(false)} className="mt-4 px-6 py-2.5 rounded-xl bg-zinc-800 text-xs font-semibold text-white">Cancel</button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="w-full max-w-md sticky top-0 z-30 bg-[#09090b]/95 border-b border-zinc-900 backdrop-blur-md px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-white">Winks</h1>
        <button
          onClick={() => setWorkModeActive(true)}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
        >
          <Briefcase className="h-4 w-4" />
        </button>
      </header>

      {/* Tab Switcher */}
      <section className="w-full max-w-md px-4 py-4">
        <div className="flex rounded-xl bg-[#121217] p-1 border border-zinc-800/80">
          <button
            onClick={() => setActiveTab("received")}
            className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "received" ? "bg-purple-600 text-white shadow-md shadow-purple-500/20" : "text-zinc-400 hover:text-white"
            }`}
          >
            Received
          </button>
          <button
            onClick={() => setActiveTab("sent")}
            className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "sent" ? "bg-purple-600 text-white shadow-md shadow-purple-500/20" : "text-zinc-400 hover:text-white"
            }`}
          >
            Sent
          </button>
        </div>
      </section>

      {/* List */}
      <section className="w-full max-w-md px-4 space-y-2">
        {currentWinks.map((wink) => (
          <div
            key={wink.id}
            onClick={() => router.push(`/profile/${wink.id}`)}
            className="flex items-center justify-between p-3.5 bg-[#121217] border border-zinc-900 rounded-xl hover:border-purple-500/30 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={wink.image} alt={wink.name} className="h-12 w-12 rounded-xl object-cover border border-zinc-800" />
                {wink.unread && (
                  <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-purple-500 rounded-full border-2 border-[#121217]" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{wink.name}</h3>
                <p className="text-xs text-zinc-500">
                  {activeTab === "received" ? "Winked you" : "You winked them"}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-500 font-medium">{wink.time}</span>
              <ChevronRight className="h-4 w-4 text-zinc-600" />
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
          <Link href="/winks" className="flex flex-col items-center gap-1 text-purple-400">
            <Flame className="h-5 w-5" />
            <span className="text-[10px] font-medium">Winks</span>
          </Link>
          <Link href="/messages" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white relative">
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
