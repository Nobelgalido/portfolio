"use client";
import { useEffect, useState, useRef } from "react";

const ROLES = ["Full Stack Developer", "Problem Solver", "Open to Work"];

const STACK = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  Backend: ["ASP.NET Core", "NestJS", "Django", "Node.js", "C#"],
  Database: ["PostgreSQL", "MS SQL Server", "MongoDB"],
  Tools: ["Docker", "Git", "GitHub", "VS Code", "Figma"],
  "Cloud & AI": ["IBM Cloud", "Kubernetes", "Claude API", "Streamlit"],
};

const PROJECTS = [
  {
    title: "AI Resume Tailor",
    status: "live",
    description:
      "A 3-agent pipeline that analyzes a job description and rewrites your resume to match it — built with Python, Streamlit, and the Claude API. Used in my actual job applications.",
    stack: ["Python", "Streamlit", "Claude API"],
    github: "https://github.com/galidonobel",
    demo: null,
  },
  {
    title: "BizFlow",
    status: "in progress",
    description:
      "AI-powered business management system with CRM, Invoicing, and Inventory modules. Built with Next.js 14, NestJS, PostgreSQL, and ASP.NET Core for reporting.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "ASP.NET Core", "Claude API"],
    github: "https://github.com/galidonobel/bizflow",
    demo: null,
  },
  {
    title: "IBM Full Stack Capstone",
    status: "live",
    description:
      "Car dealership web app with React frontend, Django/Node.js backends, MongoDB, IBM Watson NLU for sentiment analysis, and CI/CD via GitHub Actions. Personal contributions include the Node.js inventory microservice and Watson integration.",
    stack: ["React", "Django", "Node.js", "MongoDB", "Docker", "IBM Watson"],
    github: "https://github.com/galidonobel",
    demo: null,
  },
  {
    title: "AI Code Review Tool",
    status: "live",
    description:
      "Automated code review tool that fetches GitHub pull requests and uses the Gemini API to surface issues, suggest improvements, and summarize changes.",
    stack: ["TypeScript", "Gemini API", "GitHub API"],
    github: "https://github.com/galidonobel",
    demo: null,
  },
];

function useTypewriter(words: string[]) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 60);
    } else if (!deleting && charIdx === current.length) {
      if (wordIdx === words.length - 1) {
        setDone(true);
        return;
      }
      timeout = setTimeout(() => setDeleting(true), 1400);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 35);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((w) => w + 1);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, done, words]);

  return display;
}

export default function Home() {
  const role = useTypewriter(ROLES);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            fontSize: "1rem",
            letterSpacing: "-0.02em",
            color: "var(--text)",
          }}
        >
          alfred<span style={{ color: "var(--accent)" }}>.</span>
        </span>
        <a
          href="#contact"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "var(--bg)",
            background: "var(--accent)",
            padding: "0.45rem 1.1rem",
            borderRadius: "6px",
            textDecoration: "none",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
        >
          Hire me
        </a>
      </nav>

      {/* HERO */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 2rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.85rem",
            color: "var(--accent)",
            marginBottom: "1.2rem",
            letterSpacing: "0.05em",
          }}
        >
          {"// Hello, world."}
        </p>
        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}
        >
          I'm Alfred Galido.
          <br />
          <span style={{ color: "var(--text-muted)" }}>
            {role}
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "0.9em",
                background: "var(--accent)",
                marginLeft: "3px",
                verticalAlign: "middle",
                animation: "blink 1s step-end infinite",
              }}
            />
          </span>
        </h1>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1.1rem",
            color: "var(--text-muted)",
            maxWidth: "560px",
            marginBottom: "2.5rem",
            lineHeight: 1.7,
          }}
        >
          CS graduate from Manila building full-stack web applications. I care about clean code,
          real users, and shipping things that actually work.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a
            href="#projects"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              color: "var(--bg)",
              background: "var(--accent)",
              padding: "0.75rem 1.75rem",
              borderRadius: "8px",
              textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
          >
            View my work
          </a>
          <a
            href="https://github.com/galidonobel"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "0.95rem",
              color: "var(--text)",
              border: "1px solid var(--border)",
              padding: "0.75rem 1.75rem",
              borderRadius: "8px",
              textDecoration: "none",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "6rem 2rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        <Label>About</Label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem" }}>
          <div>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "1rem" }}>
              I'm a Computer Science graduate (BS, CCDI, 2025) based in Sampaloc, Manila. I hold an
              IBM Full Stack Software Developer Professional Certificate and have hands-on experience
              with both .NET and JavaScript ecosystems.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
              I'm actively looking for junior software developer roles in Metro Manila where I can
              build real things, learn fast, and contribute to a team that ships.
            </p>
          </div>
          <div>
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "1.5rem",
              }}
            >
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "var(--accent)",
                  marginBottom: "0.75rem",
                  letterSpacing: "0.05em",
                }}
              >
                {"// currently building"}
              </p>
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: "1rem",
                  marginBottom: "0.5rem",
                }}
              >
                BizFlow
              </p>
              <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                AI-powered business management system — CRM, Invoicing, Inventory. Next.js +
                NestJS + PostgreSQL.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STACK */}
      <section
        id="stack"
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "6rem 2rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        <Label>Stack</Label>
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {Object.entries(STACK).map(([category, items]) => (
            <div key={category} style={{ display: "flex", gap: "2rem", alignItems: "flex-start" }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  minWidth: "100px",
                  paddingTop: "0.5rem",
                  letterSpacing: "0.03em",
                }}
              >
                {category}
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {items.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.8rem",
                      color: "var(--text)",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      padding: "0.35rem 0.75rem",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "6rem 2rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        <Label>Projects</Label>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.borderColor = "var(--accent)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)")
              }
            >
              <div
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
              >
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: "1rem",
                  }}
                >
                  {p.title}
                </span>
                {p.status === "in progress" && (
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.7rem",
                      color: "var(--accent)",
                      border: "1px solid var(--accent)",
                      borderRadius: "4px",
                      padding: "0.2rem 0.5rem",
                      letterSpacing: "0.03em",
                    }}
                  >
                    in progress
                  </span>
                )}
              </div>
              <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
                {p.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {p.stack.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.72rem",
                      color: "var(--text-muted)",
                      background: "rgba(108,99,255,0.1)",
                      borderRadius: "4px",
                      padding: "0.2rem 0.5rem",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "1rem", marginTop: "auto" }}>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                  >
                    GitHub ↗
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.85rem",
                      color: "var(--accent)",
                      textDecoration: "none",
                    }}
                  >
                    Live demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "6rem 2rem 8rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        <Label>Contact</Label>
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}
        >
          Let's work together.
        </h2>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "1rem",
            maxWidth: "480px",
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          I'm actively looking for junior software developer roles in Metro Manila. If you're
          hiring or want to connect, reach out.
        </p>
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          <a
            href="mailto:galidoalfred@gmail.com"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              color: "var(--bg)",
              background: "var(--accent)",
              padding: "0.75rem 1.75rem",
              borderRadius: "8px",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
          >
            Email me
          </a>
          <a
            href="https://www.linkedin.com/in/alfrednobelgalido/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "0.95rem",
              color: "var(--text)",
              border: "1px solid var(--border)",
              padding: "0.75rem 1.75rem",
              borderRadius: "8px",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/galidonobel"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
              fontSize: "0.95rem",
              color: "var(--text)",
              border: "1px solid var(--border)",
              padding: "0.75rem 1.75rem",
              borderRadius: "8px",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "2rem",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem",
            color: "var(--text-muted)",
          }}
        >
          © 2026 Alfred Nobel Galido — Manila, PH
        </p>
      </footer>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (max-width: 640px) {
          [data-grid] { grid-template-columns: 1fr !important; }
          [data-about-grid] { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.75rem",
        color: "var(--accent)",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: "2.5rem",
      }}
    >
      {children}
    </p>
  );
}
