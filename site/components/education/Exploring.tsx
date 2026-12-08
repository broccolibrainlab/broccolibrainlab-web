import { EDUCATION_SECTION, anchor } from "@/lib/site";
import LpIntro from "../landing/LpIntro";
import Pill from "../landing/Pill";

const PILLARS = [
  { figure: "Study science", label: "& recall", text: "Spaced review, active practice and timed mocks built into every week." },
  { figure: "Deterministic", label: "Planning", text: "Same inputs, same plan — fast, transparent and easy to adjust." },
  { figure: "Local first", label: "Always yours", text: "Your schedule lives on your device, with export whenever you need it." },
];

export default function Exploring() {
  return (
    <LpIntro
      id={EDUCATION_SECTION.exploring}
      title="Why we build for learning"
      paragraphs={[
        "Exam weeks rarely fail from a lack of effort — they fail from plans that ignore syllabus size, uneven gaps between papers, and what happens when you fall behind.",
        "We build student tools that pair clean interfaces with proven learning principles: realistic time blocks, spaced review, and honest triage when time is tight.",
        "Cramless is our first flagship project in education, designed from real university exam timetables and refined with students.",
      ]}
      action={<Pill href={anchor(EDUCATION_SECTION.cramless)}>See Cramless</Pill>}
      figures={PILLARS}
    />
  );
}
