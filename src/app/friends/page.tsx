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
  Lock,
  CheckCircle2,
  Sparkles
} from "lucide-react";

interface Visitor {
  name: string;
  image: string;
  time: string;
  blurred?: boolean;
}

export default function FriendsPage() {
  const router = useRouter();
  const [workModeActive, setWorkModeActive] = useState<boolean>(false);

  const visitors: Visitor[] = [
    { name: "Leo", image: "/images/jamie.png", time: "Just now", blurred: true },
    { name: "Sam", image: "/images/alex.png", time: "5m ago", blurred: true },
    { name: "Ethan", image: "/images/mason.png", time: "1h ago", blurred: true },
  ];

  return (
    <main className="flex-1 bg-[#09090b] text-white min-h-screen pb-24 relative flex flex-col items-center justify-between">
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
        <h1 className="text-xl font-semibold text-white">Visitors</h1>
        <button
          onClick={() => setWorkModeActive(true)}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white"
        >
          <Briefcase className="h-4 w-4" />
        </button>
      </header>

      {/* Selector Tabs */}
      <section className="w-full max-w-md px-4 py-4 flex gap-3">
        <button className="bg-purple-600/15 border border-purple-500 text-purple-400 px-4 py-2 rounded-xl text-xs font-semibold flex-1">
          Recent (3)
        </button>
        <button className="bg-[#121217] border border-zinc-800 text-zinc-400 px-4 py-2 rounded-xl text-xs font-semibold flex-1 flex items-center justify-center gap-1">
          All Visitors <span className="bg-purple-500/20 text-purple-400 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">Premium</span>
        </button>
      </section>

      {/* Locked Visitors List */}
      <section className="w-full max-w-md px-4 flex-1 flex flex-col justify-center items-center py-6">
        <div className="bg-[#121217]/60 border border-zinc-800/80 rounded-2xl p-6 text-center space-y-6 w-full shadow-xl">
          <div className="mx-auto h-16 w-16 bg-purple-950/20 border border-purple-500/30 rounded-2xl flex items-center justify-center">
            <Lock className="h-7 w-7 text-purple-400" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-white">Upgrade to Premium</h3>
            <p className="text-xs text-zinc-400">Unlock visitor tracking and connect instantly.</p>
          </div>

          <div className="space-y-3.5 text-left max-w-xs mx-auto">
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0" />
              <span>Unlimited visitor history</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0" />
              <span>See exactly who viewed you</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-zinc-300">
              <CheckCircle2 className="h-4 w-4 text-purple-400 flex-shrink-0" />
              <span>Know when they visited your profile</span>
            </div>
          </div>

          <button
            onClick={() => alert("Premium tier mock checkout initiated!")}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-sm transition-all hover:brightness-110 flex items-center justify-center gap-1.5 shadow-lg shadow-purple-500/25"
          >
            <Sparkles className="h-4 w-4" />
            Go Premium
          </button>
        </div>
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
          <Link href="/messages" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white relative">
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-1 right-2 h-4 w-4 bg-purple-500 text-[9px] font-bold flex items-center justify-center rounded-full">
              3
            </span>
            <span className="text-[10px] font-medium">Messages</span>
          </Link>
          <Link href="/friends" className="flex flex-col items-center gap-1 text-purple-400">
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
