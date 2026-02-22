"use client";
import { useState } from "react";
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

const platforms = [
  { id: "twitter", icon: "🐦", label: "Twitter Thread" },
  { id: "linkedin", icon: "💼", label: "LinkedIn Post" },
  { id: "instagram", icon: "📸", label: "Instagram Caption" },
  { id: "newsletter", icon: "📧", label: "Newsletter" },
];

export default function Home() {
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("twitter");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRepurpose = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/repurpose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, platform }),
      });
      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      setResult("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <h1 className="text-xl font-bold text-purple-400">ContentHub</h1>
        <div className="flex gap-4 items-center">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="text-sm text-gray-400 hover:text-white transition">Login</button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="text-sm bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-full transition">
                Get Started
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center text-center px-4 py-16">
        <span className="text-xs bg-purple-900/50 text-purple-300 px-3 py-1 rounded-full mb-6">
          Powered by Clerk
        </span>
        <h2 className="text-5xl font-extrabold leading-tight max-w-3xl mb-6">
          One Post, <span className="text-purple-400">Every Platform</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-xl mb-10">
          Paste any content and instantly transform it into Twitter threads, LinkedIn posts, Instagram captions, and newsletters in seconds.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {platforms.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlatform(p.id)}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition ${
                platform === p.id
                  ? "border-purple-500 bg-purple-900/30"
                  : "border-white/10 bg-white/5 hover:border-white/30"
              }`}
            >
              <span className="text-3xl">{p.icon}</span>
              <span className="text-sm font-medium text-gray-300">{p.label}</span>
            </button>
          ))}
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Paste your blog post, article, or any long-form content here..."
          className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-4 text-gray-300 placeholder-gray-600 resize-none focus:outline-none focus:border-purple-500 transition"
        />

        <button
          onClick={handleRepurpose}
          disabled={loading || !content.trim()}
          className="mt-4 w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-2xl text-lg font-semibold transition"
        >
          {loading ? "Generating..." : `Generate ${platforms.find((p) => p.id === platform)?.label} →`}
        </button>

        {result && (
          <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-purple-400 font-semibold">Generated Content</h3>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded-full transition"
              >
                Copy
              </button>
            </div>
            <p className="text-gray-300 whitespace-pre-wrap">{result}</p>
          </div>
        )}
      </section>
    </main>
  );
}