import { EDUCATION_SECTION } from "@/lib/site";
import Pill from "../landing/Pill";

const CRAMLESS_URL = "https://cramless.broccolibrain.net/";
const CRAMLESS_REPO = "https://github.com/vihangasath/cramless";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const HIGHLIGHTS = [
  {
    title: "Timetable extraction",
    text: "Upload a PDF, screenshot or pasted table; validated parsing confirms exam dates, codes and times.",
  },
  {
    title: "Study-science scheduler",
    text: "Pure TypeScript engine allocates learn, practice, spaced review, mock and final-revision blocks.",
  },
  {
    title: "Honest triage & replanning",
    text: "Surfaces tight weeks clearly, protects sleep and breaks, and replans around missed days.",
  },
  {
    title: "Local-first & .ics export",
    text: "Runs offline in your browser with IndexedDB storage, calendar export and printable checklists.",
  },
];

export default function Cramless() {
  return (
    <section className="lp-areas lp-play" id={EDUCATION_SECTION.cramless} aria-labelledby="cramless-title">
      <div className="lp-wrap">
        <div className="lp-head">
          <div>
            <h2 className="lp-big" id="cramless-title">
              Cramless
            </h2>
            <p className="lp-big lp-head-lede">
              Your exam timetable, turned into a day-by-day study schedule you can actually follow.
            </p>
          </div>
          <div className="lp-head-aside">
            <p className="lp-small">
              Upload your exam timetable, rate your coverage and difficulty per module, and get a realistic plan that
              adapts whenever life happens.
            </p>
            <div className="lp-actions">
              <Pill href={CRAMLESS_URL} chip external>
                Open Cramless
              </Pill>
              <Pill href={CRAMLESS_REPO} variant="outline" external>
                Source on GitHub
              </Pill>
            </div>
          </div>
        </div>

        <div className="lp-stage">
          <video
            className="lp-stage-video"
            controls
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            poster={`${base}/education/cramless-poster.jpg`}
            aria-label="Cramless 20-second launch walkthrough showing timetable upload, deterministic scheduling, and daily study blocks"
          >
            <source src={`${base}/education/cramless-launch.mp4`} type="video/mp4" />
          </video>
        </div>

        <ul className="lp-stage-highlights" role="list">
          {HIGHLIGHTS.map((item) => (
            <li className="lp-list-item" key={item.title}>
              <h3 className="lp-small lp-list-title">{item.title}</h3>
              <p className="lp-small lp-list-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
