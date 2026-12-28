import type { Metadata } from "next";
import { ArtistAuthForm } from "@/components/auth/artist-auth-form";

export const metadata: Metadata = { title: "Create Artist Account" };

export default function SignupPage() {
  return <ArtistAuthForm mode="signup" />;
}
