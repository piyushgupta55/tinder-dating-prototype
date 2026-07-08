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
  CheckCircle,
  Briefcase,
  X,
  MessageSquare,
  SlidersHorizontal,
  Map,
  Grid
} from "lucide-react";

interface MapProfile {
  id: string;
  name: string;
  age: number;
  distance: string;
  verified: boolean;
  intent: string;
  image: string;
  position: string;
  topPercent: string;
  leftPercent: string;
  ringColor: string;
}

export default function MapPage() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string>("mason");
  const [workModeActive, setWorkModeActive] = useState<boolean>(false);

  const mapProfiles: MapProfile[] = [
    {
      id: "mason",
      name: "Mason",
      age: 30,
      distance: "1.2 miles away",
      verified: true,
      intent: "Relationship",
      image: "/images/mason.png",
      position: "Bottom",
      topPercent: "70%",
      leftPercent: "68%",
      ringColor: "border-emerald-500 shadow-emerald-500/20",
    },
    {
      id: "jamie",
      name: "Jamie",
      age: 32,
      distance: "2.1 miles away",
      verified: true,
      intent: "Looking for Fun",
      image: "/images/jamie.png",
      position: "Top",
      topPercent: "28%",
      leftPercent: "24%",
      ringColor: "border-purple-500 shadow-purple-500/20",
    },
    {
      id: "alex",
      name: "Alex",
      age: 28,
      distance: "1.4 miles away",
      verified: false,
      intent: "Friends",
      image: "/images/alex.png",
      position: "Versatile",
      topPercent: "45%",
      leftPercent: "18%",
      ringColor: "border-blue-500 shadow-blue-500/20",
    },
    {
      id: "sam",
      name: "Sam",
      age: 29,
      distance: "0.9 miles away",
      verified: false,
      intent: "Friends with Benefits",
      image: "/images/alex.png",
      position: "Top",
      topPercent: "20%",
      leftPercent: "52%",
      ringColor: "border-pink-500 shadow-pink-500/20",
    },
    {
      id: "ethan",
      name: "Ethan",
      age: 33,
      distance: "1.7 miles away",
      verified: true,
      intent: "Relationship",
      image: "/images/mason.png",
      position: "Bottom",
      topPercent: "28%",
      leftPercent: "76%",
      ringColor: "border-orange-500 shadow-orange-500/20",
    },
    {
      id: "leo",
      name: "Leo",
      age: 28,
      distance: "1.1 miles away",
      verified: true,
      intent: "Skip the Chat",
      image: "/images/jamie.png",
      position: "Bottom",
      topPercent: "60%",
      leftPercent: "30%",
      ringColor: "border-amber-500 shadow-amber-500/20",
    },
    {
      id: "chris",
      name: "Chris",
      age: 27,
      distance: "0.8 miles away",
      verified: true,
      intent: "Gym Buddy",
      image: "/images/alex.png",
      position: "Top",
      topPercent: "42%",
      leftPercent: "78%",
      ringColor: "border-teal-500 shadow-teal-500/20",
    },
  ];

  const selectedProfile =
    mapProfiles.find((p) => p.id === selectedId) || mapProfiles[0];

  return (
    <main className="flex-1 bg-[#09090b] text-white min-h-screen pb-24 relative overflow-hidden flex flex-col items-center justify-between">
      
      {/* Work Mode Screen Mockup */}
      {workModeActive && (
        <div className="fixed inset-0 z-50 bg-[#0c0d12] flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="w-full max-w-sm space-y-6">
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Briefcase className="h-12 w-12 text-emerald-400" />
              </div>
            </div>
            <h2 className="text-xl font-semibold text-emerald-400">Work Mode Active</h2>
            <p className="text-zinc-400 text-sm">
              Redirecting you to corporate-safe portal...
            </p>
            <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-800 font-mono text-xs text-zinc-500">
              bbc.com
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-2/3 animate-pulse" />
            </div>
            <p className="text-xs text-zinc-600">Tap anywhere to cancel</p>
            <button
              onClick={() => setWorkModeActive(false)}
              className="mt-4 px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Top Map Action Bar */}
      <section className="w-full max-w-md px-4 pt-6 pb-2 z-10 flex items-center justify-between">
        <div className="flex rounded-xl bg-[#121217] p-1 border border-zinc-800/80">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-zinc-400 hover:text-white transition-all"
          >
            <Grid className="h-3.5 w-3.5" />
            Grid
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-purple-600 text-white shadow-md shadow-purple-500/20 transition-all">
            <Map className="h-3.5 w-3.5" />
            Map
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => alert("Open advanced filters")}
            className="p-2.5 rounded-xl bg-[#121217] border border-zinc-800 text-zinc-400 hover:text-white hover:border-purple-500/50 transition-all"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
          
          <div className="h-9 w-9 rounded-xl bg-purple-900/30 border border-purple-500/30 flex items-center justify-center text-xs font-bold text-purple-400">
            12
          </div>
        </div>
      </section>

      {/* Radar Map Sandbox Canvas */}
      <div className="flex-1 w-full max-w-md relative min-h-[420px] bg-[radial-gradient(#1c1917_1px,transparent_1px)] [background-size:16px_16px] border border-zinc-900 rounded-3xl mx-4 my-2 overflow-hidden shadow-2xl">
        {/* Dark Street Map Pattern Mockup */}
        <div className="absolute inset-0 bg-[#0e0e13]/40 mix-blend-overlay" />
        
        {/* Radar waves and scan indicator */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full border border-purple-500/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-44 w-44 rounded-full border border-purple-500/15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full border border-purple-500/20 flex items-center justify-center bg-purple-950/5">
          <span className="h-4 w-4 bg-purple-500 rounded-full active-pulse" />
        </div>

        {/* Map Profiles Coordinates */}
        {mapProfiles.map((p) => {
          const isSelected = p.id === selectedId;
          return (
            <div
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              style={{ top: p.topPercent, left: p.leftPercent }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 z-10"
            >
              <div className="relative group">
                {/* Profile Image container with border ring and shadow glow */}
                <div
                  className={`h-11 w-11 rounded-full border-2 bg-zinc-900 overflow-hidden flex items-center justify-center transition-all ${p.ringColor} ${
                    isSelected ? "scale-115 border-white ring-4 ring-purple-500/30" : "hover:scale-105"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Active little dot */}
                <span className="absolute bottom-0 right-0 h-3 w-3 bg-emerald-500 border border-[#09090b] rounded-full" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Profile Detail Box */}
      <section className="w-full max-w-md px-4 py-2 z-10">
        <div className="bg-[#121217] border border-zinc-800 rounded-2xl p-4 flex items-center justify-between shadow-xl transition-all duration-300">
          <div className="flex items-center gap-4.5">
            {/* Avatar thumbnail */}
            <div className="h-16 w-16 rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProfile.image}
                alt={selectedProfile.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Profile Info */}
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-base text-white">
                  {selectedProfile.name}, {selectedProfile.age}
                </span>
                {selectedProfile.verified && (
                  <CheckCircle className="h-4.5 w-4.5 text-purple-400 fill-purple-400/20" />
                )}
              </div>
              <p className="text-xs text-zinc-400 font-medium">
                {selectedProfile.distance}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-bold text-purple-400 bg-purple-500/15 border border-purple-500/25 px-2 py-0.5 rounded-md">
                  {selectedProfile.intent}
                </span>
                {selectedProfile.position && (
                  <span className="text-[10px] font-semibold text-zinc-400">
                    {selectedProfile.position}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Chat Button */}
          <button
            onClick={() => alert(`Start chat session with ${selectedProfile.name}!`)}
            className="h-12 w-12 rounded-xl bg-zinc-800 border border-zinc-700 hover:border-purple-500/50 hover:bg-zinc-700/60 flex items-center justify-center text-zinc-300 hover:text-white transition-all shadow-md"
          >
            <MessageSquare className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Floating Work Mode */}
      <button
        onClick={() => setWorkModeActive(true)}
        className="fixed bottom-24 right-4 z-20 h-12 w-12 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-purple-500/50 flex items-center justify-center shadow-lg transition-all"
        title="Activate Work Mode"
      >
        <Briefcase className="h-5 w-5" />
      </button>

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
