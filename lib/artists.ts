import type { StaticImageData } from "next/image";
import brijesh from "@/public/artist/Brijesh-Shrestha-is-a-celebrated-Nepali-R-B-artist-known-for-his-soulful-voice-and-genre-blending-compositions-3-.jpg";
import achurjya from "@/public/artist/achurjya_borpatra.jpg";
import sushant from "@/public/artist/sushantkhatri.jpg";
import anxmus from "@/public/artist/anxmus.jpg";
import santosh from "@/public/artist/santosh sunar.jpeg";

export interface Artist {
  name: string;
  image: StaticImageData;
  label: "Label Services" | "Self-Distributed";
  featured: boolean;
  genre: string;
  bio: string;
  /** Unverified figure from the original site. Kept here, not shown, until confirmed. */
  monthlyListeners: string;
}

export const artists: Artist[] = [
  {
    name: "Brijesh Shrestha",
    image: brijesh,
    label: "Label Services",
    featured: true,
    genre: "R&B / Soul / Pop",
    bio: "Celebrated Nepali R&B powerhouse known for soulful vocal delivery, chart-topping hits, and groundbreaking modern compositions.",
    monthlyListeners: "850K+",
  },
  {
    name: "Achurjya Borpatra",
    image: achurjya,
    label: "Self-Distributed",
    featured: true,
    genre: "Folk Fusion / Acoustic",
    bio: "Acclaimed singer-songwriter blending soulful Northeast Indian and Himalayan acoustic roots with contemporary storytelling.",
    monthlyListeners: "420K+",
  },
  {
    name: "Sushant Khatri",
    image: sushant,
    label: "Self-Distributed",
    featured: true,
    genre: "Urban / Hip-Hop / Dance",
    bio: "Internationally renowned dancer, choreographer, and recording artist bringing electric rhythm and cinematic visuals to the global stage.",
    monthlyListeners: "610K+",
  },
  {
    name: "Anxmus",
    image: anxmus,
    label: "Label Services",
    featured: false,
    genre: "Electronic / Trap / Bass",
    bio: "Prolific electronic producer crafting dark, atmospheric soundscapes and heavy-hitting festival beats across South Asia.",
    monthlyListeners: "230K+",
  },
  {
    name: "Santosh Sunar",
    image: santosh,
    label: "Self-Distributed",
    featured: false,
    genre: "Contemporary Pop / Folk",
    bio: "Dynamic vocalist and lyricist bringing heart-stirring melodies and authentic Nepali folk-pop sensibilities to loyal listeners.",
    monthlyListeners: "190K+",
  },
];
