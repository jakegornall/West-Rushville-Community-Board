"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, Shield, Info } from "lucide-react";
import AddressAutocomplete from "@/components/AddressAutocomplete";

export default function RegisterPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"register" | "login">("register");
  const [address, setAddress] = useState("");
  const [addressConfirmed, setAddressConfirmed] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddressChange = (value: string, confirmed: boolean) => {
    setAddress(value);
    setAddressConfirmed(confirmed);
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!address.trim()) {
      setError("Please enter and select your home address.");
      return;
    }

    if (mode === "register" && !addressConfirmed) {
      setError(
        "Please select your address from the dropdown to verify you live in West Rushville."
      );
      return;
    }

    setLoading(true);

    const endpoint =
      mode === "register" ? "/api/auth/register" : "/api/auth/login";
    const body =
      mode === "register"
        ? { address, displayName: displayName.trim() || undefined }
        : { address };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-light mb-4">
          <UserPlus className="h-7 w-7 text-primary-dark" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">
          {mode === "register" ? "Join Your Community" : "Welcome Back"}
        </h1>
        <p className="text-muted mt-2">
          {mode === "register"
            ? "Register to submit issues and vote on community priorities"
            : "Sign in with your registered address"}
        </p>
      </div>

      {/* Privacy notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div className="flex gap-3">
          <Shield className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">No password needed</p>
            <p className="leading-relaxed">
              Your address <em>is</em> your login. We{" "}
              <strong>never store your address</strong> — only a one-way
              cryptographic hash used to verify residency and prevent duplicate
              accounts. Read our{" "}
              <Link href="/privacy" className="underline font-medium">
                Privacy Policy
              </Link>{" "}
              for details.
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-card border border-border rounded-xl p-6 shadow-sm"
      >
        {error && (
          <div className="mb-4 p-3 bg-danger-light/50 border border-danger/20 text-danger rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Home Address <span className="text-danger">*</span>
            </label>
            <AddressAutocomplete
              value={address}
              onChange={handleAddressChange}
              required
            />
            <p className="mt-1.5 text-xs text-muted flex items-center gap-1">
              <Info className="h-3 w-3 shrink-0" />
              {mode === "register"
                ? "Only West Rushville / Rushville, OH addresses are accepted."
                : "Enter the address you registered with and select it from the list."}
            </p>
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Display Name{" "}
                <span className="text-muted font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Anonymous Resident"
                maxLength={100}
                className="w-full rounded-lg border border-border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
              <p className="mt-1 text-xs text-muted">
                Leave blank to remain anonymous
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-dark transition-colors disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "register"
              ? "Create Account"
              : "Sign In"}
          </button>
        </div>
      </form>

      <p className="text-center text-sm text-muted mt-4">
        {mode === "register" ? (
          <>
            Already registered?{" "}
            <button
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className="text-primary font-medium hover:underline"
            >
              Sign in
            </button>
          </>
        ) : (
          <>
            New to the community?{" "}
            <button
              onClick={() => {
                setMode("register");
                setError("");
              }}
              className="text-primary font-medium hover:underline"
            >
              Register
            </button>
          </>
        )}
      </p>
    </div>
  );
}
