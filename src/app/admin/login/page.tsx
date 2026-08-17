"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/logo";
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
    <div className="flex min-h-screen items-center justify-center bg-[#1a1410] px-6 text-[#f3eee6]">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-[2rem] border border-white/15 bg-[#2a2119] p-8 shadow-2xl"
      >
        <Logo tone="light" className="h-12 w-auto max-w-[200px] object-contain object-left" />
        <p className="mt-5 text-xs tracking-[0.35em] text-[#c4a574] uppercase">
          Admin Console
        </p>
        <h1 className="mt-3 font-display text-3xl text-[#f3eee6]">Sign in</h1>
        <p className="mt-2 text-sm text-white/50">
          Role-based access for clinic operations.
        </p>

        <div className="mt-8 space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
