import type { Metadata } from "next";
import { ArtistAuthForm } from "@/components/auth/artist-auth-form";

export const metadata: Metadata = {
  title: "Artist Login",
  description: "Sign in to the 8K Everest artist dashboard to manage releases, follow streams and review royalties.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return <ArtistAuthForm mode="login" />;
}
