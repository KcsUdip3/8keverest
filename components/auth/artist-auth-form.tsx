"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { actionClass } from "@/components/shared/action";
import { site } from "@/lib/site";
import footerArt from "@/public/images/footer.jpeg";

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
    <main className="min-h-screen bg-ground text-bone lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(33rem,0.9fr)]">
      <section className="relative isolate hidden overflow-hidden lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-end p-[var(--gutter)]">
          <Image src={footerArt} alt="" fill priority sizes="55vw" className="engraving -z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--ground)_12%,transparent_75%)]" />
          <p className="font-display text-display-md">
            Your music.
            <br />
            Your momentum.
          </p>
          <p className="mt-6 max-w-md text-lead text-bone-soft">
            Release worldwide, follow every stream, and keep your career moving from one clear dashboard.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen flex-col px-[var(--gutter)] py-6 lg:border-l lg:border-line lg:px-16">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex min-h-11 items-center gap-3 font-semibold">
            <Image src="/8k-everest-mark.png" alt="" width={40} height={40} className="size-10 rounded-full bg-white" />
            8K Everest
          </Link>
          <Link href="/" className="link flex min-h-11 items-center text-sm">Back to website</Link>
        </div>

        <div className="m-auto w-full max-w-[30rem] py-12">
          <h1 className="font-display text-display-sm">{isSignup ? "Start your next release." : "Sign in to your music."}</h1>
          <p className="mt-4 text-bone-soft">
            {isSignup ? "Already have an account?" : "New to 8K Everest?"}{" "}
            <Link href={isSignup ? "/login" : "/signup"} className="link inline-block py-2 text-bone">
              {isSignup ? "Log in" : "Create an account"}
            </Link>
          </p>

          <p className="mt-6 border-l-2 border-ember pl-4 text-sm text-bone-soft">
            Demo mode: any non-empty email, phone number, and password will work. Please don&apos;t use a real password.
          </p>

          <button type="button" disabled={isSubmitting} onClick={completeDemoLogin} className="mt-8 flex min-h-13 w-full items-center justify-center gap-3 rounded-sm bg-bone px-6 font-medium text-ink transition-colors hover:bg-white disabled:opacity-60">
            <GoogleIcon /> Continue with Google
          </button>

          <div className="my-7 flex items-center gap-4 text-sm text-bone-soft">
            <span className="h-px flex-1 bg-line" /> or continue with <span className="h-px flex-1 bg-line" />
          </div>

          <div role="group" aria-label="Sign in method" className="mb-6 grid grid-cols-2">
            {(["email", "phone"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={credentialMode === item}
                onClick={() => setCredentialMode(item)}
                className={`min-h-11 border-b-2 capitalize transition-colors ${credentialMode === item ? "border-ember text-bone" : "border-line text-bone-soft hover:text-bone"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignup && (
              <label className="block">
                Artist or label name
                <input required name="name" autoComplete="organization" placeholder="Your artist name" className="control mt-2" />
              </label>
            )}
            <label key={credentialMode} className="block">
              {credentialMode === "email" ? "Email address" : "Phone number"}
              <input
                required
                name={credentialMode}
                type={credentialMode === "email" ? "email" : "tel"}
                autoComplete={credentialMode === "email" ? "email" : "tel"}
                placeholder={credentialMode === "email" ? "artist@example.com" : "+977 98XXXXXXXX"}
                className="control mt-2"
              />
            </label>
            <div>
              <label htmlFor="password">Password</label>
              <div className="relative mt-2">
                <input
                  required
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  placeholder={isSignup ? "Create a password" : "Enter any password"}
                  className="control"
                  style={{ paddingRight: "3.5rem" }}
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute top-1/2 right-1 flex size-11 -translate-y-1/2 items-center justify-center text-bone-soft hover:text-bone">
                  {showPassword ? <EyeOff aria-hidden="true" className="size-5" /> : <Eye aria-hidden="true" className="size-5" />}
                </button>
              </div>
            </div>

            {!isSignup && (
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Password help")}`} className="link inline-flex min-h-11 items-center text-sm">
                Forgot password?
              </a>
            )}

            <button type="submit" disabled={isSubmitting} className={actionClass("primary", "w-full disabled:opacity-60")}>
              {isSubmitting ? "Opening dashboard…" : isSignup ? "Create account" : "Log in"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
