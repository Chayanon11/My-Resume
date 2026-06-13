import { NextResponse } from "next/server";
import { profile } from "@/data/resume";
import { cases } from "@/data/cases";
import { stackGroups } from "@/data/stack";
import { experience } from "@/data/experience";
import { interests } from "@/data/interests";

// Structured JSON Resume — readable, machine-friendly snapshot of the site data.
export function GET() {
  const data = {
    $schema: "chayanon-os/resume/v1",
    name: profile.name,
    title: profile.title,
    tagline: profile.tagline,
    location: profile.location,
    intro: profile.intro,
    contact: {
      email: profile.email,
      github: profile.github,
      linkedin: profile.linkedin,
      resumePdf: profile.resumePdf,
    },
    experience,
    cases: cases.map((c) => ({
      index: c.index,
      slug: c.slug,
      kind: c.kind,
      title: c.title,
      org: c.org,
      role: c.role,
      period: c.period,
      image: c.image ?? null,
      summary: c.summary,
      stack: c.stack,
      built: c.built,
      impact: c.impact,
      decisions: c.decisions,
      signal: c.signal,
      links: c.links ?? [],
    })),
    stack: stackGroups,
    interests,
  };

  return NextResponse.json(data, {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
