import Link from "next/link";

export default function AuthLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#19392f] px-5 py-12 flex flex-col items-center justify-center">
      <Link href="/" className="mb-8 font-serif text-3xl text-[#f6f4ed]">ResumePilot.</Link>
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}
