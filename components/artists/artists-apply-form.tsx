/**
 * artists/artists-apply-form.tsx
 *
 * Artist application form for Label Services & Distribution onboarding.
 */

"use client";

import { useState } from "react";
import { Send, CheckCircle2, Music, User, Mail, Link2 } from "lucide-react";
import { SectionLabel } from "@/components/shared/section-label";
import { Button } from "@/components/ui/button";

export function ArtistsApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    artistName: "",
    email: "",
    serviceType: "Self-Distributed",
    demoLink: "",
    genre: "Pop / R&B",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="apply" className="py-24 px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-[1000px] mx-auto">
        <SectionLabel text="Artist Application" />

        <div className="mt-8 mb-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-medium tracking-tight mb-4">
            Join the 8K Everest Roster
          </h2>
          <p className="text-muted-foreground text-lg">
            Submit your profile or unreleased demo to be considered for our Label Services program or start self-distributing immediately.
          </p>
        </div>

        <div className="p-8 md:p-12 rounded-3xl bg-muted/20 border border-border shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
              <h3 className="text-2xl font-display font-medium text-foreground">Application Received!</h3>
              <p className="text-muted-foreground max-w-md mx-auto text-sm">
                Thank you, <span className="font-semibold text-foreground">{formData.artistName}</span>. Our A&R and onboarding team will review your submission and get back to you within 24–48 hours.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                variant="outline"
                className="rounded-full mt-4"
              >
                Submit another request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Artist / Band / Label Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="text"
                      placeholder="e.g. Maya Sound"
                      value={formData.artistName}
                      onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Contact Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="email"
                      placeholder="artist@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Interest Tier *
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
                  >
                    <option value="Self-Distributed">Self-Distribution (100% Royalties)</option>
                    <option value="Label Services">Label Services (A&R, Marketing & Pitching)</option>
                    <option value="Sync Licensing">Sync Licensing & Publishing</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    Spotify / SoundCloud / Demo Link *
                  </label>
                  <div className="relative">
                    <Link2 className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      required
                      type="url"
                      placeholder="https://spotify.com/artist/... or private SoundCloud"
                      value={formData.demoLink}
                      onChange={(e) => setFormData({ ...formData, demoLink: e.target.value })}
                      className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-foreground/20"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" size="lg" className="w-full rounded-full bg-foreground text-background hover:bg-foreground/90 font-medium">
                  Submit Application
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
