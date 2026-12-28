import type { Metadata } from "next";
import { ArtistAuthForm } from "@/components/auth/artist-auth-form";

export const metadata: Metadata = { title: "Artist Login" };

export default function LoginPage() {
  return <ArtistAuthForm mode="login" />;
}
