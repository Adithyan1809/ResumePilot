"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function GuestEntry({ buttonClassName }) {
  const { enterGuest, user, loading } = useAuth();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function openWorkspace() {
    setPending(true);
    setError("");
    try {
      if (!user) await enterGuest();
      router.push("/dashboard");
    } catch {
      setError("Couldn’t open your workspace. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="my-4">
      <button type="button" onClick={openWorkspace} disabled={loading || pending}
        className={buttonClassName || "cursor-pointer rounded border border-current px-4 py-2 font-semibold disabled:opacity-60"}>
        {pending ? "Opening workspace…" : user ? "Open my workspace" : "Continue as guest"}
      </button>
      {error && <div role="alert">{error}</div>}
    </div>
  );
}
