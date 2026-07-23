"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form-fields";

type UserRow = {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
};

export default function AdminUsersPage() {
  const [items, setItems] = useState<UserRow[]>([]);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "receptionist",
  });
  const [error, setError] = useState("");

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/users?limit=50");
      const json = await res.json();
      if (!json.success) {
        setError(json.message ?? "Failed to load users");
        return;
      }
      setItems(json.data.items);
    });
  }

  useEffect(() => {
    load();
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      setError("");
      const res = await fetch("/api/v1/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.message ?? "Create failed");
        return;
      }
      setForm({ name: "", email: "", password: "", role: "receptionist" });
      load();
    });
  }

  return (
    <div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <h1 className="font-display text-3xl">Users & roles</h1>
        <p className="mt-2 text-white/50">
          Admin · Doctor · Editor · Receptionist
        </p>
        {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        <div className="mt-6 space-y-3">
          {items.map((user) => (
            <div
              key={user._id}
              className="rounded-2xl border border-white/10 bg-[#221a14] px-5 py-4"
            >
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-white/45">
                {user.email} · {user.role}
              </p>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-3 rounded-2xl border border-white/10 bg-[#221a14] p-5 lg:col-span-2"
      >
        <h2 className="font-display text-xl">Create user</h2>
        <div>
          <Label className="text-white/50">Name</Label>
          <Input
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Email</Label>
          <Input
            type="email"
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>
        <div>
          <Label className="text-white/50">Password</Label>
          <Input
            type="password"
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            minLength={8}
          />
        </div>
        <div>
          <Label className="text-white/50">Role</Label>
          <Select
            className="border-white/10 bg-[#1a1410] text-white"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
            <option value="editor">Editor</option>
            <option value="receptionist">Receptionist</option>
          </Select>
        </div>
        <Button type="submit" variant="gold" disabled={pending} className="w-full">
          Create user
        </Button>
      </form>
    </div>
  );
}
