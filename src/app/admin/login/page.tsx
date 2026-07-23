"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@zaytoondental.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      const res = await fetch("/api/v1/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.message ?? "Login failed");
        return;
      }
      router.push("/admin");
      router.refresh();
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-[2rem] border border-white/10 bg-[#221a14] p-8 shadow-2xl"
      >
        <p className="text-xs tracking-[0.35em] text-[#c4a574] uppercase">
          Zaytoon Admin
        </p>
        <h1 className="mt-3 font-display text-3xl">Sign in</h1>
        <p className="mt-2 text-sm text-white/50">
          Role-based access for clinic operations.
        </p>

        <div className="mt-8 space-y-4">
          <div>
            <Label htmlFor="email" className="text-white/50">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-white/10 bg-[#1a1410] text-white"
              required
            />
          </div>
          <div>
            <Label htmlFor="password" className="text-white/50">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-white/10 bg-[#1a1410] text-white"
              required
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" variant="gold" className="w-full" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </Button>
        </div>
      </form>
    </div>
  );
}
