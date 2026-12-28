/**
 * services/services-label-spotlight.tsx
 *
 * Deep-dive spotlight on 8K Everest's bespoke Label Services program.
 * Highlights high-touch human support, priority playlist pitching, and bespoke marketing.
 */

import { Sparkles, Users, Award, LineChart } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ServicesLabelSpotlight() {
  return (
    <section className="py-24 px-6 lg:px-8 bg-neutral-950 text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <SectionLabel text="Bespoke Representation" dark />

        <div className="grid lg:grid-cols-12 gap-16 items-center mt-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Invitation & Audition Only</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight leading-tight">
              Label Services: The power of a major record label with indie freedom.
            </h2>

            <p className="text-neutral-400 text-lg leading-relaxed">
              For established artists and breakthrough talents who have outgrown standard automated distribution. We assign a dedicated product manager, fund strategic marketing campaigns, and personally pitch your music to editorial curators at Apple Music, Spotify, and YouTube.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full bg-white text-black hover:bg-white/90">
                <Link href="/artists">Apply for label services</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full border-neutral-800 text-white hover:bg-neutral-900">
                <Link href="/distribution">Standard self-distribution</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              {
                icon: Users,
                title: "Dedicated A&R Team",
                desc: "Direct access to creative strategists and release planners.",
              },
              {
                icon: Award,
                title: "Priority DSP Pitching",
                desc: "Direct relationship with playlist curators worldwide.",
              },
              {
                icon: LineChart,
                title: "Marketing Funding",
                desc: "Custom marketing advances and campaign execution.",
              },
              {
                icon: Sparkles,
                title: "100% Master Retention",
                desc: "You always retain complete ownership of your master recordings.",
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 backdrop-blur-sm">
                  <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center mb-4 text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-display font-medium text-white mb-2">{card.title}</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
