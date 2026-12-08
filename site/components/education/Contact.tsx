import { EDUCATION_SECTION } from "@/lib/site";
import LpClosing from "../landing/LpClosing";

export default function Contact() {
  return (
    <LpClosing
      id={EDUCATION_SECTION.contact}
      title="Learn with us?"
      statement="Try Cramless for your next exam season, share feedback, or help build what comes next."
      note="Students, educators and builders"
      subject="Education"
    />
  );
}
