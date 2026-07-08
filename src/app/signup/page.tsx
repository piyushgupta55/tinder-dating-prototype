"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Smile,
  Users,
  Dumbbell,
  Flame,
  Zap,
  Lock,
  ArrowLeft,
  User,
  Calendar,
  LockKeyhole
} from "lucide-react";

interface IntentOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  colorClass: string;
  iconColor: string;
  bgGrad: string;
}

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
  });
  const [selectedIntent, setSelectedIntent] = useState<string | null>(null);

  const intents: IntentOption[] = [
    {
      id: "fun",
      label: "Looking for Fun",
      icon: <Smile className="h-6 w-6" />,
      colorClass: "border-purple-500/30 text-purple-400 hover:border-purple-500/80 hover:bg-purple-950/20",
      iconColor: "text-purple-400",
      bgGrad: "rgba(168, 85, 247, 0.15)",
    },
    {
      id: "friends",
      label: "Friends",
      icon: <Users className="h-6 w-6" />,
      colorClass: "border-blue-500/30 text-blue-400 hover:border-blue-500/80 hover:bg-blue-950/20",
      iconColor: "text-blue-400",
      bgGrad: "rgba(59, 130, 246, 0.15)",
    },
    {
      id: "relationship",
      label: "Relationship",
      icon: <Heart className="h-6 w-6" />,
      colorClass: "border-pink-500/30 text-pink-400 hover:border-pink-500/80 hover:bg-pink-950/20",
      iconColor: "text-pink-400",
      bgGrad: "rgba(236, 72, 153, 0.15)",
    },
    {
      id: "gym",
      label: "Gym Buddy",
      icon: <Dumbbell className="h-6 w-6" />,
      colorClass: "border-emerald-500/30 text-emerald-400 hover:border-emerald-500/80 hover:bg-emerald-950/20",
      iconColor: "text-emerald-400",
      bgGrad: "rgba(16, 185, 129, 0.15)",
    },
    {
      id: "fwb",
      label: "Friends with Benefits",
      icon: <Flame className="h-6 w-6" />,
      colorClass: "border-orange-500/30 text-orange-400 hover:border-orange-500/80 hover:bg-orange-950/20",
      iconColor: "text-orange-400",
      bgGrad: "rgba(249, 115, 22, 0.15)",
    },
    {
      id: "skip",
      label: "Skip the Chat",
      icon: <Zap className="h-6 w-6" />,
      colorClass: "border-amber-500/30 text-amber-400 hover:border-amber-500/80 hover:bg-amber-950/20",
      iconColor: "text-amber-400",
      bgGrad: "rgba(245, 158, 11, 0.15)",
    },
  ];

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#09090b] px-4 py-8 sm:px-6 lg:px-8">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[100px]" />

      <div className="w-full max-w-md space-y-8 rounded-2xl border border-purple-500/10 bg-[#121217]/90 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300">
        
        {step === 2 && (
          <button
            onClick={() => setStep(1)}
            className="flex items-center text-xs text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </button>
        )}

        {step === 1 ? (
          <div>
            <div className="flex flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-600 to-pink-600">
                <Heart className="h-6 w-6 text-white" fill="currentColor" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-white">Create your account</h2>
              <p className="mt-1.5 text-xs text-gray-400">Join a vibrant community of authentic vibe checks.</p>
            </div>

            <form onSubmit={handleNextStep} className="mt-6 space-y-4">
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <User className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="block w-full rounded-xl border border-zinc-800 bg-[#161620] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Calendar className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  type="number"
                  required
                  placeholder="Age"
                  min="18"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="block w-full rounded-xl border border-zinc-800 bg-[#161620] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <User className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="block w-full rounded-xl border border-zinc-800 bg-[#161620] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="block w-full rounded-xl border border-zinc-800 bg-[#161620] py-3 pl-10 pr-3 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full justify-center rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:from-purple-500 hover:to-pink-500"
              >
                Continue
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-bold tracking-tight text-white text-center">
              What are you looking for today?
            </h2>
            <p className="mt-2 text-xs text-gray-400 text-center max-w-xs">
              Choose your intent to see people looking for the same.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 w-full">
              {intents.map((item) => {
                const isSelected = selectedIntent === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedIntent(item.id)}
                    style={{
                      borderColor: isSelected ? "var(--primary)" : undefined,
                      boxShadow: isSelected ? `0 0 15px ${item.bgGrad}` : undefined,
                      backgroundColor: isSelected ? item.bgGrad : undefined,
                    }}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all duration-300 min-h-[100px] ${item.colorClass}`}
                  >
                    <div className={`${item.iconColor} mb-2`}>
                      {item.icon}
                    </div>
                    <span className="text-xs font-semibold text-white leading-tight">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-xs text-zinc-500 text-center">
              You can change this anytime
            </p>

            <button
              onClick={() => router.push("/")}
              disabled={!selectedIntent}
              className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-lg shadow-purple-500/25 transition-all duration-200 hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continue
            </button>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
              <LockKeyhole className="h-3.5 w-3.5" />
              Your choice is private
            </div>
          </div>
        )}

        <div className="text-center text-xs text-gray-400 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-purple-400 hover:text-purple-300">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
