import { useEffect, type CSSProperties } from "react";

// Why the eNPS is the one question, and how it feeds the quarterly loop.
// Copy is Joe's own, from the Tuan deck slides "enpsq", "enpswhy" and
// "enpsmoves" (11 Dec 2026), made generic (no client named). The same copy
// is in the culture brief PDFs. Used on /brief/culture and /culture-engine.
//
// Self-contained: its own styles under .enx-. `accent` is the host page's
// brand color; `accentText` a darker shade for small text on white;
// `accentOnDark` a lighter one for the dark question card (defaults to
// `accent`). `steps` adds the five quarterly steps (the long form, for
// /culture-engine) and shortens the closing band, since the steps already
// carry the factors and the To Do list.

const STEPS = [
  { t: "Ask the question", s: "Plus 1 to 3 deep-dive questions" },
  { t: "What matters most", s: "The Dreamscope Factors, ranked, by branch and team" },
  { t: "The To Do list", s: "Fixes your own people suggested" },
  { t: "Action, mapped to goals", s: "Managers act on their own team's data" },
  { t: "Repeat, and see what moved", s: "" },
];

const css = `
  .enx { --enx-dark: #1E2B3A; --enx-line: #E7DECF; margin-top: 2rem; }
  .enx-q { background: var(--enx-dark); border-radius: 12px; padding: 1.4rem 1.6rem; color: rgba(255,255,255,0.8); }
  .enx-q .tg { font-size: 0.72rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--enx-accent-dark); }
  .enx-q .q { font-family: 'DM Serif Display', serif; font-size: clamp(1.35rem, 3vw, 1.8rem); line-height: 1.22; color: #fff; margin: 0.4rem 0 0.5rem; }
  .enx-q .sc { font-size: 0.98rem; line-height: 1.55; margin: 0; }
  .enx-q .sc b { color: #fff; font-weight: 600; }
  .enx-vs { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem; }
  .enx-v { background: #fff; border: 1px solid var(--enx-line); border-radius: 12px; padding: 1.1rem 1.2rem; }
  .enx-v.work { border-color: var(--enx-accent); }
  .enx-v .tg { font-size: 0.72rem; font-weight: 700; letter-spacing: 1.6px; text-transform: uppercase; color: #6E6357; }
  .enx-v.work .tg { color: var(--enx-accent-text); }
  .enx-v .q { font-weight: 600; color: var(--enx-dark); margin: 0.4rem 0 0.3rem; font-size: 1rem; }
  .enx-v .b { font-size: 0.92rem; line-height: 1.5; margin: 0; }
  .enx-v .say { font-family: 'DM Serif Display', serif; font-style: italic; font-size: 1.1rem; line-height: 1.35; color: var(--enx-accent-text); margin: 0.6rem 0 0; }
  .enx-band { margin: 1rem 0 0; font-size: 1rem; line-height: 1.6; max-width: 700px; }
  .enx-band b { color: var(--enx-dark); font-weight: 600; }
  .enx-steps { list-style: none; padding: 0; margin: 1.6rem 0 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.8rem; counter-reset: enx; }
  .enx-steps li { border-top: 2px solid var(--enx-accent); padding-top: 0.7rem; counter-increment: enx; }
  .enx-steps li::before { content: counter(enx); display: block; font-family: 'DM Serif Display', serif; font-size: 1.4rem; color: var(--enx-accent-text); line-height: 1; margin-bottom: 0.35rem; }
  .enx-steps .t { font-weight: 600; color: var(--enx-dark); font-size: 0.95rem; display: block; }
  .enx-steps .s { font-size: 0.85rem; line-height: 1.45; display: block; margin-top: 0.2rem; }
  @media (max-width: 820px) {
    .enx-vs { grid-template-columns: 1fr; }
    .enx-steps { grid-template-columns: 1fr; gap: 0.6rem; }
  }
`;

type Props = {
  accent: string;
  accentText: string;
  /** Accent for text on the dark question card; defaults to `accent`. */
  accentOnDark?: string;
  steps?: boolean;
};

const EnpsWhy = ({ accent, accentText, accentOnDark, steps = false }: Props) => {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const vars = { "--enx-accent": accent, "--enx-accent-text": accentText, "--enx-accent-dark": accentOnDark ?? accent } as CSSProperties;

  return (
    <div className="enx" style={vars}>
      <div className="enx-q">
        <span className="tg">The one question, every quarter</span>
        <p className="q">
          “How likely are you to recommend working here to friends and family?”
        </p>
        <p className="sc">
          0 to 10, and why? <b>The why is the whole method.</b> What people
          write unprompted is what is actually top of mind, not what they think
          they should say.
        </p>
      </div>
      <div className="enx-vs">
        <div className="enx-v">
          <span className="tg">NPS · after a meal</span>
          <p className="q">“How likely are you to recommend this pasta?”</p>
          <p className="b">
            One meal. One hour of your life, and you may never have it again.
          </p>
          <p className="say">“It was okay, not that great. A 6 or a 7.”</p>
        </div>
        <div className="enx-v work">
          <span className="tg">eNPS · about work</span>
          <p className="q">“How likely are you to recommend working here?”</p>
          <p className="b">
            Half your waking hours, every workday. About 2,000 hours a year,
            year after year.
          </p>
          <p className="say">
            “Working here? Wow. Yes, I would. Or no, good God, because…”
          </p>
        </div>
      </div>
      <p className="enx-band">
        <b>It is a fundamentally different question.</b> What surfaces is the
        thing that is top of mind, good or bad.
        {steps
          ? " Run it again every quarter, and watch it move."
          : " Every answer gets sorted against the 20 Dreamscope Factors and ranked by site and team, and your people's own fixes become the To Do list. Run it again next quarter, and watch it move."}
      </p>
      {steps && (
        <ol className="enx-steps">
          {STEPS.map((st) => (
            <li key={st.t}>
              <span className="t">{st.t}</span>
              {st.s && <span className="s">{st.s}</span>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default EnpsWhy;
