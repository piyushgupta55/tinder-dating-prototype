"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle,
  Flame,
  MessageCircle,
  UserPlus,
  Navigation,
  Compass,
  Users,
  User as UserIcon,
  Lock,
  Camera,
  Video
} from "lucide-react";

interface ProfileDetail {
  id: string;
  name: string;
  age: number;
  distance: string;
  status: string;
  verified: boolean;
  intent: string;
  image: string;
  bio: string;
  details: {
    lookingFor: string;
    interestedIn: string;
    position: string;
    tribe: string;
  };
  albumCount: {
    photos: number;
    private: number;
    videos: number;
    friends: number;
  };
}

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  const profileId = resolvedParams.id;
  const [winked, setWinked] = useState(false);

  const profileData: Record<string, ProfileDetail> = {
    jamie: {
      id: "jamie",
      name: "Jamie",
      age: 32,
      distance: "2.1 miles away",
      status: "Online now",
      verified: true,
      intent: "Looking for Fun",
      image: "/images/jamie.png",
      bio: "Love good vibes, travel, and gym. Always up for something fun!",
      details: {
        lookingFor: "Fun & Friends",
        interestedIn: "Everyone",
        position: "Top",
        tribe: "Discreet",
      },
      albumCount: {
        photos: 6,
        private: 3,
        videos: 2,
        friends: 45,
      },
    },
    alex: {
      id: "alex",
      name: "Alex",
      age: 28,
      distance: "1.4 miles away",
      status: "Active recently",
      verified: false,
      intent: "Friends",
      image: "/images/alex.png",
      bio: "Looking to explore new cafes and chill in the city.",
      details: {
        lookingFor: "Friends",
        interestedIn: "Men",
        position: "Versatile",
        tribe: "Jock",
      },
      albumCount: {
        photos: 4,
        private: 0,
        videos: 1,
        friends: 12,
      },
    },
    mason: {
      id: "mason",
      name: "Mason",
      age: 30,
      distance: "3.2 miles away",
      status: "Online now",
      verified: true,
      intent: "Relationship",
      image: "/images/mason.png",
      bio: "Down to earth, coffee lover, seeking a long term adventure.",
      details: {
        lookingFor: "Relationship",
        interestedIn: "Women",
        position: "N/A",
        tribe: "Casual",
      },
      albumCount: {
        photos: 8,
        private: 5,
        videos: 3,
        friends: 88,
      },
    },
  };

  const profile = profileData[profileId] || profileData.jamie;

  return (
    <main className="flex-1 bg-[#09090b] text-white min-h-screen pb-24">
      {/* Cover / Profile Image */}
      <div className="relative aspect-[4/5] w-full max-w-md mx-auto bg-zinc-800 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.image}
          alt={profile.name}
          className="h-full w-full object-cover"
        />

        {/* Top Floating Buttons */}
        <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="p-2.5 rounded-xl bg-[#09090b]/60 backdrop-blur-md border border-zinc-800 text-white hover:bg-zinc-900 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        </div>

        {/* Image bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent" />

        {/* Profile Card Header Info */}
        <div className="absolute bottom-6 left-6 right-6 z-10 space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-semibold text-white">
              {profile.name}, {profile.age}
            </span>
            {profile.verified && (
              <CheckCircle className="h-6 w-6 text-purple-400 fill-purple-400/20" />
            )}
          </div>

          <div className="flex items-center gap-4 text-xs text-zinc-300">
            <div className="flex items-center gap-1">
              <Navigation className="h-3.5 w-3.5" />
              <span>{profile.distance}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 active-pulse" />
              <span>{profile.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Section */}
      <section className="px-6 py-2 max-w-md mx-auto space-y-6">
        {/* Quick Action Buttons */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => {
              setWinked(true);
              alert(`You sent a Wink to ${profile.name}!`);
            }}
            className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
              winked
                ? "bg-purple-600/20 border-purple-500 text-purple-400"
                : "bg-[#121217] border-zinc-800 text-zinc-400 hover:border-purple-500/50 hover:text-white"
            }`}
          >
            <Flame className={`h-5 w-5 ${winked ? "fill-purple-400" : ""}`} />
            <span className="text-[10px] font-bold mt-1">Wink</span>
          </button>

          <button
            onClick={() => alert(`Start chat session with ${profile.name}!`)}
            className="flex flex-col items-center justify-center p-3 bg-[#121217] border border-zinc-800 hover:border-purple-500/50 text-zinc-400 hover:text-white rounded-xl transition-all"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="text-[10px] font-bold mt-1">Message</span>
          </button>

          <button
            onClick={() => alert(`Friend request sent to ${profile.name}!`)}
            className="flex flex-col items-center justify-center p-3 bg-[#121217] border border-zinc-800 hover:border-purple-500/50 text-zinc-400 hover:text-white rounded-xl transition-all"
          >
            <UserPlus className="h-5 w-5" />
            <span className="text-[10px] font-bold mt-1">Add Friend</span>
          </button>
        </div>

        {/* Gallery / Albums Grid */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-[#121217] border border-zinc-800/80 p-2.5 rounded-xl text-center cursor-pointer hover:border-purple-500/40">
            <Camera className="h-4.5 w-4.5 text-purple-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">{profile.albumCount.photos}</div>
            <div className="text-[9px] text-zinc-500">Photos</div>
          </div>
          <div className="bg-[#121217] border border-zinc-800/80 p-2.5 rounded-xl text-center cursor-pointer hover:border-purple-500/40 relative">
            <Lock className="h-4.5 w-4.5 text-pink-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">{profile.albumCount.private}</div>
            <div className="text-[9px] text-zinc-500">Private</div>
          </div>
          <div className="bg-[#121217] border border-zinc-800/80 p-2.5 rounded-xl text-center cursor-pointer hover:border-purple-500/40">
            <Video className="h-4.5 w-4.5 text-emerald-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">{profile.albumCount.videos}</div>
            <div className="text-[9px] text-zinc-500">Videos</div>
          </div>
          <div className="bg-[#121217] border border-zinc-800/80 p-2.5 rounded-xl text-center cursor-pointer hover:border-purple-500/40">
            <Users className="h-4.5 w-4.5 text-blue-400 mx-auto mb-1" />
            <div className="text-xs font-bold text-white">{profile.albumCount.friends}</div>
            <div className="text-[9px] text-zinc-500">Friends</div>
          </div>
        </div>

        {/* Bio / About me */}
        <div className="space-y-2">
          <h4 className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
            About me
          </h4>
          <p className="text-sm text-zinc-300 leading-relaxed bg-[#121217] p-4 rounded-xl border border-zinc-900">
            {profile.bio}
          </p>
        </div>

        {/* Detailed parameters */}
        <div className="space-y-2">
          <h4 className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
            Details
          </h4>
          <div className="bg-[#121217] border border-zinc-900 rounded-xl divide-y divide-zinc-900/60 overflow-hidden">
            <div className="flex justify-between p-3.5 text-sm">
              <span className="text-zinc-400">Looking for</span>
              <span className="font-semibold text-white">{profile.details.lookingFor}</span>
            </div>
            <div className="flex justify-between p-3.5 text-sm">
              <span className="text-zinc-400">Interested in</span>
              <span className="font-semibold text-white">{profile.details.interestedIn}</span>
            </div>
            <div className="flex justify-between p-3.5 text-sm">
              <span className="text-zinc-400">Position</span>
              <span className="font-semibold text-white">{profile.details.position}</span>
            </div>
            <div className="flex justify-between p-3.5 text-sm">
              <span className="text-zinc-400">Tribe</span>
              <span className="font-semibold text-white">{profile.details.tribe}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#09090b]/90 border-t border-zinc-900 backdrop-blur-md py-3 px-4">
        <div className="max-w-md mx-auto flex items-center justify-around">
          <Link href="/" className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white">
            <Compass className="h-5 w-5" />
            <span className="text-[10px] font-medium">Discover</span>
          </Link>
          <button
            onClick={() => alert("Winks tab")}
            className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white"
          >
            <Flame className="h-5 w-5" />
            <span className="text-[10px] font-medium">Winks</span>
          </button>
          <button
            onClick={() => alert("Messages tab")}
            className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white relative"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="absolute -top-1 right-2 h-4 w-4 bg-purple-500 text-[9px] font-bold flex items-center justify-center rounded-full">
              3
            </span>
            <span className="text-[10px] font-medium">Messages</span>
          </button>
          <button
            onClick={() => alert("Friends tab")}
            className="flex flex-col items-center gap-1 text-zinc-400 hover:text-white"
          >
            <Users className="h-5 w-5" />
            <span className="text-[10px] font-medium">Friends</span>
          </button>
          <Link href="/profile/jamie" className="flex flex-col items-center gap-1 text-purple-400">
            <UserIcon className="h-5 w-5" />
            <span className="text-[10px] font-medium">Profile</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
