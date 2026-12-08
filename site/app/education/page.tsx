import type { Metadata, Viewport } from "next";
import PageShell from "@/components/PageShell";
import Contact from "@/components/education/Contact";
import Cramless from "@/components/education/Cramless";
import Exploring from "@/components/education/Exploring";
import Hero from "@/components/education/Hero";
import { SITE, THEME_COLOR } from "@/lib/site";

export const metadata: Metadata = {
  title: `Education · ${SITE.name}`,
  description: `Educational software built by ${SITE.name} — including Cramless, a study-science exam timetable planner.`,
};

export const viewport: Viewport = { themeColor: THEME_COLOR.education };

export default function EducationPage() {
  return (
    <PageShell theme="education" area="education">
      <Hero />
      <Exploring />
      <Cramless />
      <Contact />
    </PageShell>
  );
}
