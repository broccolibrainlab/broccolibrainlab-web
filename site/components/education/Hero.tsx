import { EDUCATION_SECTION, anchor } from "@/lib/site";
import HeroPhoto from "../landing/HeroPhoto";
import LpHero from "../landing/LpHero";
import Pill from "../landing/Pill";

export default function Hero() {
  return (
    <LpHero
      overlay
      media={
        // Temporarily reuses the team photo; swap to hero-education.jpg once supplied.
        <HeroPhoto photo="team" alt="Two people shaking hands with a dog sitting beside them in grassy hills." />
      }
      title={["Built for how", "students learn."]}
      lede={<>Practical study tools shaped by cognitive science — starting with&nbsp;Cramless.</>}
      actions={
        <>
          <Pill href={anchor(EDUCATION_SECTION.cramless)} chip>
            Explore Cramless
          </Pill>
          <Pill href={anchor(EDUCATION_SECTION.exploring)}>Why we build</Pill>
        </>
      }
    />
  );
}
