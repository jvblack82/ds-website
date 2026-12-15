import { useEffect, type CSSProperties } from "react";

// "The big picture" (the happy-customers formula), made generic for the site.
// Systems drive behavior, behavior delivers the customer experience, and that
// experience makes happy, loyal customers. The first three are what we design
// and build together; the last is what the client gets.
// Source: DS Framework\elements\happy-customers-formula.md, the DXCON canvas
// (2 Dec) and the Tuan deck "bigpic" slide (11 Dec). Copy matches the culture
// brief PDFs in Branding & Marketing\Generic Deck & Brief.
//
// Self-contained like FrameworkMap and VoiceLoop: its own styles under .bpx-.
// `accent` sets the brand color of the page it sits on (caramel on the warm
// brief, teal on the cool /culture page). From 760px up the four cards sit in
// a row with a bracket under the first three; below that they stack, each
// with its own small label, and arrows point down.

const CARDS = [
  {
    t: "The systems that drive behavior.",
    k: "The seven places",
    s: "you already run, from hiring to how you decide",
  },
  {
    t: "How your people behave.",
    k: "Values:",
    s: "the behaviors each team needs, grouped and named",
  },
  {
    t: "The ideal customer experience.",
    k: "Your North Star:",
    s: "what a customer should feel, every time",
  },
];

const css = `
  .bpx { --bpx-dark: #1E2B3A; --bpx-line: #E7DECF; margin-top: 2rem; }
  .bpx-row { display: flex; align-items: stretch; }
  .bpx-card { flex: 1 1 0; min-width: 0; background: #fff; border: 1px solid var(--bpx-line); border-radius: 12px; padding: 1.1rem 1.1rem 1rem; display: flex; flex-direction: column; justify-content: space-between; }
  .bpx-card .t { font-weight: 700; color: var(--bpx-dark); font-size: 1.12rem; line-height: 1.25; margin: 0; }
  .bpx-card .s { font-size: 0.88rem; line-height: 1.45; margin: 0.8rem 0 0; padding-top: 0.7rem; border-top: 1px solid var(--bpx-line); }
  .bpx-card .s b { color: var(--bpx-dark); font-weight: 600; }
  .bpx-card .tag { display: none; }
  .bpx-card.goal { background: var(--bpx-accent-text); border-color: var(--bpx-accent-text); }
  .bpx-card.goal .t { color: #fff; font-size: 1.3rem; }
  .bpx-card.goal .s { color: #fff; border-top-color: rgba(255,255,255,0.45); }
  .bpx-card.goal .s b { color: #fff; }
  .bpx-op { flex: 0 0 2rem; display: flex; align-items: center; justify-content: center; color: var(--bpx-dark); font-weight: 700; font-size: 1.3rem; }
  .bpx-under { display: flex; margin-top: 0.5rem; }
  .bpx-bracket { flex: 3 1 0; margin-right: 2rem; border: 2px solid var(--bpx-accent); border-top: none; height: 12px; border-radius: 0 0 6px 6px; }
  .bpx-get { flex: 1 1 0; }
  .bpx-labels { display: flex; margin-top: 0.45rem; font-size: 0.9rem; font-weight: 600; color: var(--bpx-dark); }
  .bpx-labels .a { flex: 3 1 0; margin-right: 2rem; text-align: center; }
  .bpx-labels .b { flex: 1 1 0; text-align: center; }

  @media (max-width: 759px) {
    .bpx-row { flex-direction: column; }
    .bpx-op { flex: 0 0 auto; padding: 0.35rem 0; transform: rotate(90deg); }
    .bpx-op.eq { transform: none; }
    .bpx-card .tag { display: block; font-size: 0.7rem; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase; color: var(--bpx-accent-text); margin-bottom: 0.4rem; }
    .bpx-card.goal .tag { color: rgba(255,255,255,0.85); }
    .bpx-under, .bpx-labels { display: none; }
  }
`;

type Props = {
  /** Brand color of the host page: fills the result card and draws the bracket. */
  accent: string;
  /** A darker shade of the accent for small text, so it passes contrast. */
  accentText: string;
};

const BigPicture = ({ accent, accentText }: Props) => {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const vars = { "--bpx-accent": accent, "--bpx-accent-text": accentText } as CSSProperties;

  return (
    <figure
      className="bpx"
      style={{ ...vars, marginLeft: 0, marginRight: 0 }}
      aria-label="The systems that drive behavior lead to how your people behave, which leads to the ideal customer experience, which equals happy, loyal customers. The first three are what we design and build together; the last is what you get."
    >
      <div className="bpx-row">
        {CARDS.map((c, i) => (
          <div className="bpx-card-wrap" key={c.t} style={{ display: "contents" }}>
            <div className="bpx-card">
              <span className="tag">We design and build together</span>
              <p className="t">{c.t}</p>
              <p className="s">
                <b>{c.k}</b> {c.s}
              </p>
            </div>
            <div className={"bpx-op" + (i === 2 ? " eq" : "")} aria-hidden="true">
              {i === 2 ? "=" : "→"}
            </div>
          </div>
        ))}
        <div className="bpx-card goal">
          <span className="tag">What you get</span>
          <p className="t">Happy, loyal customers.</p>
          <p className="s">
            <b>Your results</b>
          </p>
        </div>
      </div>
      <div className="bpx-under" aria-hidden="true">
        <div className="bpx-bracket" />
        <div className="bpx-get" />
      </div>
      <div className="bpx-labels" aria-hidden="true">
        <div className="a">What we design and build together</div>
        <div className="b">What you get</div>
      </div>
    </figure>
  );
};

export default BigPicture;
