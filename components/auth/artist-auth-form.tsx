"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Mail, Phone } from "lucide-react";

type AuthMode = "login" | "signup";
type CredentialMode = "email" | "phone";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.6h3.2c1.9-1.8 3-4.4 3-7.5Z" />
      <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.3l-3.2-2.6c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z" />
      <path fill="#FBBC05" d="M6.4 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z" />
      <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.8A9.7 9.7 0 0 0 3.1 7.4l3.3 2.7C7.2 7.7 9.4 6 12 6Z" />
    </svg>
  );
}

export function ArtistAuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [credentialMode, setCredentialMode] = useState<CredentialMode>("email");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSignup = mode === "signup";

  const completeDemoLogin = () => {
    setIsSubmitting(true);
    window.setTimeout(() => router.push("/dashboard"), 450);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    completeDemoLogin();
  };

  return (
    <main className="min-h-screen bg-[#070706] text-white lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(560px,1.1fr)]">
      <section className="relative hidden min-h-screen overflow-hidden border-r border-white/10 lg:flex lg:flex-col lg:justify-between">
        <Image src="/images/footer.jpeg" alt="" fill priority className="object-cover object-center opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        <Link href="/" className="relative z-10 m-10 flex w-fit items-center gap-3">
          <span className="relative size-10 overflow-hidden rounded-full border border-white/20 bg-white">
            <Image src="/8k-everest-logo.jpeg" alt="8K Everest" fill className="object-cover" />
          </span>
          <span className="text-xl tracking-tight">8K EVEREST</span>
        </Link>

        <div className="relative z-10 max-w-xl p-10 xl:p-16">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#DD9B3F]">
            <span className="h-px w-10 bg-[#DD9B3F]" /> Artist portal
          </span>
          <h1 className="font-display text-6xl leading-[0.92] xl:text-8xl">
            Your music.
            <br />
            <span className="text-white/45">Your momentum.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-white/55">
            Release worldwide, follow every stream, and keep your career moving from one clear dashboard.
          </p>
          <div className="mt-12 flex gap-10 border-t border-white/15 pt-6 text-sm text-white/45">
            <span><b className="block text-2xl font-normal text-white">150+</b> platforms</span>
            <span><b className="block text-2xl font-normal text-white">100%</b> royalties</span>
            <span><b className="block text-2xl font-normal text-white">24/7</b> insights</span>
          </div>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-[520px]">
          <div className="mb-12 flex items-center justify-between lg:hidden">
            <Link href="/" className="flex items-center gap-3">
              <span className="relative size-9 overflow-hidden rounded-full bg-white">
                <Image src="/8k-everest-logo.jpeg" alt="8K Everest" fill className="object-cover" />
              </span>
              <span className="text-lg">8K EVEREST</span>
            </Link>
          </div>

          <Link href="/" className="mb-10 hidden w-fit items-center gap-2 text-sm text-white/45 transition-colors hover:text-white lg:flex">
            <ArrowLeft className="size-4" /> Back to website
          </Link>

          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#DD9B3F]">
            {isSignup ? "Create artist account" : "Welcome back"}
          </p>
          <h2 className="font-display text-5xl tracking-tight sm:text-6xl">
            {isSignup ? "Start your next release." : "Sign in to your music."}
          </h2>
          <p className="mt-4 text-white/50">
            {isSignup ? "Already have an account?" : "New to 8K Everest?"}{" "}
            <Link href={isSignup ? "/login" : "/signup"} className="text-white underline decoration-[#DD9B3F] underline-offset-4">
              {isSignup ? "Log in" : "Create an account"}
            </Link>
          </p>

          <button onClick={completeDemoLogin} className="mt-9 flex h-14 w-full items-center justify-center gap-3 rounded-full border border-white/15 bg-white text-sm font-medium text-black transition hover:bg-white/90">
            <GoogleIcon /> Continue with Google
          </button>

          <div className="my-7 flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-white/25">
            <span className="h-px flex-1 bg-white/10" /> or continue with <span className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {(["email", "phone"] as const).map((item) => (
              <button key={item} type="button" onClick={() => setCredentialMode(item)} className={`flex h-10 items-center justify-center gap-2 rounded-full text-sm capitalize transition ${credentialMode === item ? "bg-[#DD9B3F] text-black" : "text-white/45 hover:text-white"}`}>
                {item === "email" ? <Mail className="size-4" /> : <Phone className="size-4" />} {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignup && (
              <label className="block text-sm text-white/70">
                Artist or label name
                <input required placeholder="Your artist name" className="mt-2 h-14 w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-[#DD9B3F]" />
              </label>
            )}
            <label className="block text-sm text-white/70">
              {credentialMode === "email" ? "Email address" : "Phone number"}
              <input required type={credentialMode === "email" ? "email" : "tel"} placeholder={credentialMode === "email" ? "artist@example.com" : "+977 98XXXXXXXX"} className="mt-2 h-14 w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-[#DD9B3F]" />
            </label>
            <label className="block text-sm text-white/70">
              Password
              <span className="relative mt-2 block">
                <input required minLength={1} type={showPassword ? "text" : "password"} placeholder={isSignup ? "Create a password" : "Enter any password"} className="h-14 w-full rounded-xl border border-white/12 bg-white/[0.03] px-4 pr-12 text-white outline-none transition placeholder:text-white/25 focus:border-[#DD9B3F]" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 hover:text-white">
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </span>
            </label>

            {!isSignup && <div className="flex justify-end"><button type="button" className="text-sm text-white/45 hover:text-white">Forgot password?</button></div>}

            <button disabled={isSubmitting} className="group flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#DD9B3F] font-medium text-black transition hover:bg-[#e8ae5e] disabled:opacity-60">
              {isSubmitting ? "Opening dashboard…" : isSignup ? "Create account" : "Log in"}
              {!isSubmitting && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />}
            </button>
          </form>

          <p className="mt-7 text-center text-xs leading-relaxed text-white/30">
            Demo mode: any non-empty email, phone number, and password will work.
          </p>
        </div>
      </section>
    </main>
  );
}
