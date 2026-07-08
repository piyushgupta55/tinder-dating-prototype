"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Filter,
  CheckCircle,
  Briefcase,
  Navigation,
  Compass,
  MessageCircle,
  Users,
  User as UserIcon,
  Flame,
  Power,
  X,
  MapPin,
  Map,
  Grid
} from "lucide-react";

interface Profile {
  id: string;
  name: string;
  age: number;
  distance: string;
  status: "Online" | "Offline" | "Right Now";
  verified: boolean;
  intent: string;
  image: string;
  bio: string;
}

export default function HomePage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [workModeActive, setWorkModeActive] = useState<boolean>(false);
  const [showFiltersModal, setShowFiltersModal] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");

  // Mock Profiles
  const profiles: Profile[] = [
    {
      id: "jamie",
      name: "Jamie",
      age: 32,
      distance: "2.1 miles away",
      status: "Online",
      verified: true,
      intent: "Looking for Fun",
      image: "/images/jamie.png",
      bio: "Love good vibes, travel, and gym. Always up for something fun!",
    },
    {
      id: "alex",
      name: "Alex",
      age: 28,
      distance: "1.4 miles away",
      status: "Right Now",
      verified: false,
      intent: "Friends",
      image: "/images/alex.png",
      bio: "Looking to explore new cafes and chill in the city.",
    },
    {
      id: "mason",
      name: "Mason",
      age: 30,
      distance: "3.2 miles away",
      status: "Online",
      verified: true,
      intent: "Relationship",
      image: "/images/mason.png",
      bio: "Down to earth, coffee lover, seeking a long term adventure.",
    },
  ];

  const filteredProfiles = profiles.filter((p) => {
    // Search filter
    if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // Quick filter badges
    if (activeFilter === "Online" && p.status !== "Online") return false;
    if (activeFilter === "Right Now" && p.status !== "Right Now") return false;
    if (activeFilter === "Verified" && !p.verified) return false;
    return true;
  });

  return (
    <main className="flex-1 bg-[#09090b] text-white min-h-screen pb-24 relative">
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
            
            {/* Fake progress bar */}
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-2/3 animate-pulse" />
            </div>

            <p className="text-xs text-zinc-600">
              Tap anywhere to cancel (PIN code required in prod)
            </p>
            <button
              onClick={() => setWorkModeActive(false)}
              className="mt-4 px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Header bar */}
      <header className="sticky top-0 z-30 bg-[#09090b]/95 border-b border-zinc-900 backdrop-blur-md px-4 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold text-white">
            Explore
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWorkModeActive(true)}
              className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-purple-500/50 transition-all"
              title="Activate Work Mode (Instant Privacy)"
            >
              <Briefcase className="h-4 w-4" />
            </button>
            <button
              onClick={() => router.push("/login")}
              className="text-xs font-semibold bg-[#161620] hover:bg-[#20202d] px-3.5 py-1.5 rounded-xl border border-zinc-800 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Search and Filters Bar */}
      <section className="px-4 py-3 max-w-md mx-auto space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search profiles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121217] border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-purple-500 placeholder-zinc-500"
          />
        </div>

        {/* View Switch and Filters Trigger */}
        <div className="flex items-center justify-between">
          <div className="flex rounded-lg bg-[#121217] p-1 border border-zinc-800/80">
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                viewMode === "grid" ? "bg-purple-600 text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              onClick={() => router.push("/map")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all text-zinc-400 hover:text-white"
            >
              <Map className="h-3.5 w-3.5" />
              Map
            </button>
          </div>

          <button
            onClick={() => setShowFiltersModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#121217] border border-zinc-800 hover:border-purple-500/50 rounded-lg text-xs text-zinc-400 hover:text-white transition-all"
          >
            <Filter className="h-3.5 w-3.5" />
            Filters
          </button>
        </div>

        {/* Active badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {["All", "Online", "Right Now", "Verified"].map((badge) => {
            const isSelected = activeFilter === badge;
            return (
              <button
                key={badge}
                onClick={() => setActiveFilter(badge)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  isSelected
                    ? "bg-purple-600/20 border-purple-500 text-purple-300"
                    : "bg-[#121217] border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
                }`}
              >
                {badge}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid or Map View Content */}
      <section className="px-4 py-2 max-w-md mx-auto">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 gap-4">
            {filteredProfiles.map((profile) => (
              <div
                key={profile.id}
                onClick={() => router.push(`/profile/${profile.id}`)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#121217] border border-zinc-900 transition-all duration-300 hover:border-purple-500/40 hover:-translate-y-1 shadow-lg"
              >
                {/* Profile Photo */}
                <div className="aspect-[4/5] w-full overflow-hidden relative bg-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Status Overlay */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#09090b]/80 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-semibold border border-zinc-800">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        profile.status === "Online"
                          ? "bg-emerald-500 active-pulse"
                          : "bg-purple-500"
                      }`}
                    />
                    {profile.status}
                  </div>
                </div>

                {/* Details Footer */}
                <div className="p-3.5 space-y-1 bg-gradient-to-t from-[#121217] to-[#121217]/90">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-white text-sm">
                      {profile.name}, {profile.age}
                    </span>
                    {profile.verified && (
                      <CheckCircle className="h-3.5 w-3.5 text-purple-400 fill-purple-400/20" />
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-zinc-400">
                    <Navigation className="h-2.5 w-2.5" />
                    <span>{profile.distance}</span>
                  </div>

                  <div className="mt-1.5 inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-400 border border-purple-500/25">
                    {profile.intent}
                  </div>
                </div>
              </div>
            ))}

            {filteredProfiles.length === 0 && (
              <div className="col-span-2 text-center py-12 text-zinc-500 text-sm">
                No profiles matching your filters.
              </div>
            )}
          </div>
        ) : (
          /* Map / Radar View mockup */
          <div className="bg-[#121217] border border-zinc-800 rounded-2xl p-6 text-center space-y-6 relative overflow-hidden aspect-square flex flex-col items-center justify-center">
            {/* Radar circular waves */}
            <div className="absolute h-64 w-64 rounded-full border border-purple-500/15 animate-ping duration-10000" />
            <div className="absolute h-48 w-48 rounded-full border border-purple-500/10" />
            <div className="absolute h-32 w-32 rounded-full border border-purple-500/20 flex items-center justify-center bg-purple-950/5">
              <span className="h-4 w-4 bg-purple-500 rounded-full active-pulse" />
            </div>

            {/* Profile dots around radar */}
            {profiles.map((p, idx) => {
              const positions = [
                "top-12 left-16",
                "bottom-16 right-12",
                "top-24 right-20",
              ];
              return (
                <div
                  key={p.id}
                  onClick={() => router.push(`/profile/${p.id}`)}
                  className={`absolute cursor-pointer transition-all hover:scale-110 ${positions[idx % positions.length]}`}
                >
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-10 w-10 rounded-full border-2 border-purple-500 object-cover shadow-lg"
                    />
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 h-3 w-3 rounded-full border-2 border-[#121217]" />
                  </div>
                </div>
              );
            })}

            <div className="relative z-10 space-y-2 mt-auto">
              <h3 className="text-sm font-semibold">Location Radar Active</h3>
              <p className="text-xs text-zinc-400">
                Displaying 3 profiles active within 5 miles.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Filters Overlay Modal */}
      {showFiltersModal && (
        <div className="fixed inset-0 z-40 bg-[#000000]/70 backdrop-blur-sm flex items-end justify-center">
          <div className="bg-[#121217] w-full max-w-md border-t border-zinc-800 rounded-t-3xl p-6 space-y-6 animate-slide-up">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold">Filters</h3>
              <button
                onClick={() => setShowFiltersModal(false)}
                className="p-1 rounded-full bg-zinc-800 hover:bg-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                  Looking for
                </label>
                <select className="w-full bg-[#161620] border border-zinc-800 rounded-xl p-3 text-sm focus:outline-none focus:border-purple-500">
                  <option>Any intent</option>
                  <option>Looking for Fun</option>
                  <option>Friends</option>
                  <option>Relationship</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                  Age Range
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="18"
                    max="60"
                    defaultValue="30"
                    className="w-full accent-purple-500"
                  />
                  <span className="text-sm font-bold">18-45+</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider">
                  Maximum Distance
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="50"
                    defaultValue="10"
                    className="w-full accent-purple-500"
                  />
                  <span className="text-sm font-bold">10 miles</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowFiltersModal(false)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-sm transition-all hover:brightness-110 shadow-lg shadow-purple-500/20"
            >
              Show Matches
            </button>
          </div>
        </div>
      )}

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#09090b]/90 border-t border-zinc-900 backdrop-blur-md py-3 px-4">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 text-purple-400">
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
