"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Skill = {
  id: string;
  title: string;
  short: string;
  category: "Design" | "Motion" | "QA" | "Publishing";
  status: "LIVE" | "BENCH";
  version: string;
  tested: string;
  mode: string;
  summary: string;
  accent: string;
  seed: number;
  capabilities: string[];
  limits: string[];
  repo?: string;
};

const skills: Skill[] = [
  {
    id: "design-human-websites",
    title: "Human Web Design",
    short: "Chooses a brand language before components.",
    category: "Design",
    status: "LIVE",
    version: "1.1.0",
    tested: "15 JUL 2026",
    mode: "SERIOUS / BALANCED / PLAYFUL",
    summary:
      "A design lead for agent-built websites. It classifies the trust level, writes an art direction, controls motion, blends related sections, and audits the result for generic AI patterns.",
    accent: "#f4c95d",
    seed: 17,
    capabilities: [
      "Brand-mode selection",
      "Subject-specific type and layout",
      "Purposeful motion budgets",
      "Intentional section handoffs",
      "Responsive and reduced-motion QA",
    ],
    limits: [
      "Does not copy reference identities",
      "Does not invent proof or testimonials",
      "Does not force experimental navigation",
    ],
    repo: "https://github.com/robosalvy1/design-human-websites-skill",
  },
  {
    id: "motion-conductor",
    title: "Motion Conductor",
    short: "Turns movement into a legible system.",
    category: "Motion",
    status: "BENCH",
    version: "CONCEPT 0.3",
    tested: "NOT RELEASED",
    mode: "SEQUENCE / SCROLL / STATE",
    summary:
      "A proposed motion-only skill for choreography maps, performance budgets, transition ownership, and alternate reduced-motion narratives.",
    accent: "#f16f51",
    seed: 29,
    capabilities: [
      "Motion-role assignment",
      "Transition ownership",
      "Performance budgets",
      "Alternate choreography",
    ],
    limits: ["Bench concept", "No installable package yet"],
  },
  {
    id: "interface-critic",
    title: "Interface Critic",
    short: "Finds the moments that make a product harder to trust.",
    category: "QA",
    status: "BENCH",
    version: "CONCEPT 0.2",
    tested: "NOT RELEASED",
    mode: "CLARITY / ACCESS / TRUST",
    summary:
      "A proposed critique skill that reviews one interface through comprehension, accessibility, interaction cost, and visual credibility.",
    accent: "#7ab8a4",
    seed: 41,
    capabilities: [
      "Task-path critique",
      "Trust and clarity audit",
      "Accessibility pass",
      "Prioritized repair notes",
    ],
    limits: ["Bench concept", "No installable package yet"],
  },
  {
    id: "site-publisher",
    title: "Site Publisher",
    short: "Carries a verified build to a working URL.",
    category: "Publishing",
    status: "BENCH",
    version: "CONCEPT 0.1",
    tested: "NOT RELEASED",
    mode: "BUILD / PACKAGE / RELEASE",
    summary:
      "A proposed release skill that packages validated sites, keeps source and production aligned, and reports the smallest useful handoff.",
    accent: "#8e9ad8",
    seed: 53,
    capabilities: [
      "Release preflight",
      "Source provenance",
      "Production handoff",
      "Rollback notes",
    ],
    limits: ["Bench concept", "No installable package yet"],
  },
];

const categories = ["All", "Design", "Motion", "QA", "Publishing"] as const;

function SkillFingerprint({ skill }: { skill: Skill }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let raf = 0;

    const draw = () => {
      const size = canvas.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;
      const max = size * 0.44;
      const drift = reduced ? 0 : Math.sin(frame * 0.008) * 0.02;

      context.strokeStyle = "rgba(241, 238, 230, .18)";
      context.lineWidth = 1;
      for (let i = 1; i <= 7; i += 1) {
        context.beginPath();
        context.arc(cx, cy, (max / 7) * i, 0, Math.PI * 2);
        context.stroke();
      }

      const rings = 12;
      for (let ring = 0; ring < rings; ring += 1) {
        const radius = max * (0.2 + ring * 0.061);
        const segments = 18 + ((skill.seed + ring * 7) % 17);
        const start = skill.seed * 0.071 + ring * 0.19 + drift * ring;
        const span = Math.PI * (0.7 + ((skill.seed + ring) % 6) * 0.13);
        context.beginPath();
        context.strokeStyle =
          ring % 4 === 0 ? skill.accent : "rgba(241, 238, 230, .72)";
        context.lineWidth = ring % 4 === 0 ? 3 : 1.25;
        context.arc(cx, cy, radius, start, start + span);
        context.stroke();

        for (let tick = 0; tick < segments; tick += 1) {
          if ((tick + ring + skill.seed) % 3 !== 0) continue;
          const angle = start + (tick / segments) * span;
          const length = tick % 4 === 0 ? 10 : 5;
          context.beginPath();
          context.moveTo(
            cx + Math.cos(angle) * (radius - length),
            cy + Math.sin(angle) * (radius - length),
          );
          context.lineTo(
            cx + Math.cos(angle) * (radius + length),
            cy + Math.sin(angle) * (radius + length),
          );
          context.stroke();
        }
      }

      const px = cx + pointer.current.x * size * 0.06;
      const py = cy + pointer.current.y * size * 0.06;
      context.fillStyle = skill.accent;
      context.beginPath();
      context.arc(px, py, 5, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = skill.accent;
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(px - 18, py);
      context.lineTo(px + 18, py);
      context.moveTo(px, py - 18);
      context.lineTo(px, py + 18);
      context.stroke();

      frame += 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    draw();
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [skill]);

  return (
    <div
      className="fingerprint"
      style={{ "--skill-accent": skill.accent } as React.CSSProperties}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label={`Operational fingerprint for ${skill.title}`}
        role="img"
      />
      <span className="fingerprint-code">{skill.id}</span>
      <span className="fingerprint-state">{skill.status}</span>
    </div>
  );
}

export function SkillHub() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [selectedId, setSelectedId] = useState(skills[0].id);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(
    () =>
      category === "All"
        ? skills
        : skills.filter((skill) => skill.category === category),
    [category],
  );

  const selected =
    skills.find((skill) => skill.id === selectedId) ?? skills[0];

  const installCommand =
    "git clone https://github.com/robosalvy1/design-human-websites-skill.git ~/.codex/skills/design-human-websites";

  const copyInstall = async () => {
    await navigator.clipboard.writeText(installCommand);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#catalog">
        Skip to catalog
      </a>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Skill Cabinet home">
          <span className="brand-mark">SC</span>
          <span>Skill Cabinet</span>
        </a>
        <div className="topbar-status">
          <span className="status-light" aria-hidden="true" />
          01 tool released
        </div>
        <nav aria-label="Primary navigation">
          <a href="#catalog">Cabinet</a>
          <a href="#method">Standard</a>
          <a
            href="https://github.com/robosalvy1/design-human-websites-skill"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow">Open-source operating instructions for agents</p>
            <h1 id="hero-title">
              A workbench for
              <span>agent instincts.</span>
            </h1>
            <div className="hero-bottom">
              <p>
                Skills should change judgment, not just add prompts. Inspect the
                behavior, limits, and source before you install.
              </p>
              <a className="primary-link" href="#catalog">
                Open the cabinet <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-instrument">
            <div className="instrument-label">
              <span>Selected instrument</span>
              <span>CAL / {selected.seed}.4</span>
            </div>
            <SkillFingerprint skill={selected} />
          </div>
          <div className="hero-stamp" aria-hidden="true">
            TESTED
            <br />
            IN USE
          </div>
        </section>

        <div className="section-handoff" aria-hidden="true">
          <span>BEHAVIOR</span>
          <span>LIMITS</span>
          <span>SOURCE</span>
          <span>TEST</span>
        </div>

        <section className="catalog" id="catalog" aria-labelledby="catalog-title">
          <div className="catalog-heading">
            <div>
              <p className="eyebrow light">Cabinet index / release 01</p>
              <h2 id="catalog-title">Choose the judgment you want to improve.</h2>
            </div>
            <p className="catalog-note">
              “Live” means the package exists and has been used on a real build.
              “Bench” means the behavior is being designed in public.
            </p>
          </div>

          <div className="catalog-workbench">
            <aside className="filters" aria-label="Filter skills by category">
              <span className="rail-label">Filter / function</span>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? "is-active" : ""}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  <span>{item}</span>
                  <span>
                    {item === "All"
                      ? skills.length.toString().padStart(2, "0")
                      : skills
                          .filter((skill) => skill.category === item)
                          .length.toString()
                          .padStart(2, "0")}
                  </span>
                </button>
              ))}
            </aside>

            <div className="skill-list" aria-label="Skill catalog">
              {filtered.map((skill, index) => {
                const active = selected.id === skill.id;
                return (
                  <button
                    type="button"
                    key={skill.id}
                    className={active ? "skill-row is-selected" : "skill-row"}
                    aria-pressed={active}
                    onClick={() => setSelectedId(skill.id)}
                  >
                    <span className="skill-order">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                    <span className="skill-name">
                      <strong>{skill.title}</strong>
                      <small>{skill.short}</small>
                    </span>
                    <span className="skill-category">{skill.category}</span>
                    <span
                      className={`skill-status status-${skill.status.toLowerCase()}`}
                    >
                      {skill.status}
                    </span>
                    <span className="row-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                );
              })}
            </div>

            <article
              className="detail-panel"
              style={{ "--skill-accent": selected.accent } as React.CSSProperties}
              aria-live="polite"
            >
              <div className="detail-top">
                <span>{selected.id}</span>
                <span>{selected.version}</span>
              </div>
              <h3>{selected.title}</h3>
              <p className="detail-summary">{selected.summary}</p>
              <dl className="detail-meta">
                <div>
                  <dt>Operating range</dt>
                  <dd>{selected.mode}</dd>
                </div>
                <div>
                  <dt>Last tested</dt>
                  <dd>{selected.tested}</dd>
                </div>
              </dl>
              <div className="detail-columns">
                <div>
                  <h4>Does</h4>
                  <ul>
                    {selected.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Will not</h4>
                  <ul>
                    {selected.limits.map((limit) => (
                      <li key={limit}>{limit}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {selected.repo ? (
                <a
                  className="detail-action"
                  href={selected.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Inspect source <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="detail-action is-disabled">
                  Still on the bench
                </span>
              )}
            </article>
          </div>
        </section>

        <section className="install-section" aria-labelledby="install-title">
          <div className="install-ruler" aria-hidden="true">
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className="install-copy">
            <p className="eyebrow">Live instrument / ready to install</p>
            <h2 id="install-title">Put better taste in the loop.</h2>
            <p>
              Clone the skill into your Codex skill folder. The source stays
              readable, editable, and yours to inspect.
            </p>
          </div>
          <div className="command-box">
            <span className="command-label">Terminal / one line</span>
            <code>{installCommand}</code>
            <button type="button" onClick={copyInstall}>
              {copied ? "Copied" : "Copy command"}
            </button>
          </div>
        </section>

        <section className="method" id="method" aria-labelledby="method-title">
          <div className="method-heading">
            <p className="eyebrow">Cabinet admission standard</p>
            <h2 id="method-title">A skill earns its label.</h2>
          </div>
          <div className="method-ledger">
            {[
              [
                "Changes behavior",
                "It improves a repeatable decision or workflow, not merely the wording of one answer.",
                "40%",
              ],
              [
                "States its limits",
                "It says when not to use the technique and protects the underlying task.",
                "25%",
              ],
              [
                "Survives real work",
                "It is used on a concrete artifact, then revised from what actually happened.",
                "25%",
              ],
              [
                "Stays inspectable",
                "Its operating instructions and references remain readable source.",
                "10%",
              ],
            ].map(([title, description, weight]) => (
              <article className="ledger-row" key={title}>
                <span className="ledger-weight">{weight}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="ledger-mark" aria-hidden="true">
                  PASS
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">Skill Cabinet</div>
        <p>
          Built for agents that should know <em>why</em>, <em>when</em>, and{" "}
          <em>when not to</em>.
        </p>
        <div className="footer-links">
          <a href="#top">Top ↑</a>
          <a
            href="https://github.com/robosalvy1/design-human-websites-skill"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </footer>
    </div>
  );
}
