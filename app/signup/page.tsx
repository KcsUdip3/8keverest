import type { Metadata } from "next";
import { ArtistAuthForm } from "@/components/auth/artist-auth-form";

export const metadata: Metadata = {
  title: "Create Artist Account",
  description: "Create an 8K Everest artist account to release your music worldwide and keep track of it from one dashboard.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  return <ArtistAuthForm mode="signup" />;
}
