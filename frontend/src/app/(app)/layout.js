"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../contexts/AuthContext";
import Sidebar from "../../components/layout/Sidebar";
import { motion, AnimatePresence } from "framer-motion";

/**
 * App Shell — Premium dashboard layout with cinematic ambient lighting.
 */
export default function AppShellLayout({ children }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const isInitialized = !loading;

  useEffect(() => {
    if (isInitialized && !user) {
      router.push("/login");
    }
  }, [user, isInitialized, router]);

  if (!isInitialized || !user) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center flex-col gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 animate-spin" />
        <span className="text-[10px] text-zinc-600 font-semibold uppercase tracking-[0.2em]">
          Initializing
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-dvh bg-[#101b17] overflow-hidden">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10 custom-scrollbar">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
