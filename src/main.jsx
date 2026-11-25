import React, { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const paths = {
  all: "/api/adoptions",
  adoption: "/api/adoptions/",
  university: "/api/adoptions/university/",
};

async function requestRecords(mode, id) {
  const url = paths[mode] + (mode === "all" ? "" : encodeURIComponent(id));
  const response = await fetch(url);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Unable to load records.");
  return {
    rows: Array.isArray(result) ? result : [result],
    url,
    status: response.status,
  };
}

function Icon({ type }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "book" ? (
        <>
          <path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z" />
          <path d="M12 5v15" />
        </>
      ) : type === "search" ? (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 5 5" />
        </>
      ) : (
        <>
          <path d="M4 11h16M14 5l6 6-6 6" />
        </>
      )}
    </svg>
  );
}

function App() {
  const [mode, setMode] = useState("all");
  const [id, setId] = useState("");
  const [state, setState] = useState({
    phase: "idle",
    rows: [],
    url: "",
    status: null,
    error: "",
  });
  const sequence = useRef(0);
  async function load(nextMode, nextId = "") {
    const current = ++sequence.current;
    setState({ phase: "loading", rows: [], url: "", status: null, error: "" });
    try {
      const result = await requestRecords(nextMode, nextId);
      if (sequence.current === current)
        setState({ ...result, phase: "success", error: "" });
    } catch (error) {
      if (sequence.current === current)
        setState({
          phase: "error",
          rows: [],
          url: "",
          status: null,
          error: error.message,
        });
    }
  }
  function changeMode(nextMode) {
    ++sequence.current;
    setMode(nextMode);
    setId(
      nextMode === "adoption"
        ? "14"
        : nextMode === "university"
          ? "100724"
          : "",
    );
    setState({ phase: "idle", rows: [], url: "", status: null, error: "" });
  }
  const caption = mode === "adoption" ? "Adoption ID" : "University ID";
  const status =
    state.phase === "success"
      ? state.rows.length +
        (state.rows.length === 1 ? " record found" : " records found")
      : state.phase === "loading"
        ? "Loading records…"
        : state.phase === "error"
          ? "Request unsuccessful"
          : "Ready to explore";
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <header className="topbar">
        <div className="shell masthead">
          <div className="brand">
            <span className="mark">
              <Icon type="book" />
            </span>
            <div>
              <strong>University Textbook Portal</strong>
              <span>Academic resources &amp; records</span>
            </div>
          </div>
          <span className="header-note">Textbook Adoption Register</span>
        </div>
      </header>
      <main id="main" className="shell">
        <section className="intro">
          <div>
            <h1>
              Adoption <br />
              register.
            </h1>
            <p>
              Explore the textbooks adopted by universities and their academic
              programs. Search the register by adoption or institution.
            </p>
          </div>
          <div className="catalog-stamp">
            <Icon type="book" />
            <span>
              ACADEMIC
              <br />
              CATALOGUE
            </span>
            <span className="year">2026</span>
          </div>
        </section>
        <section className="workspace" aria-labelledby="explore-title">
          <aside className="controls">
            <h2 id="explore-title">Explore records</h2>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                load(mode, id);
              }}
            >
              <fieldset>
                <legend>Search by</legend>
                {[
                  ["all", "All adoptions"],
                  ["adoption", "Adoption ID"],
                  ["university", "University ID"],
                ].map(([value, label]) => (
                  <label className="choice" key={value}>
                    <input
                      type="radio"
                      name="mode"
                      value={value}
                      checked={mode === value}
                      onChange={() => changeMode(value)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>
              {mode !== "all" && (
                <div className="field">
                  <label htmlFor="record-id">{caption}</label>
                  <input
                    id="record-id"
                    inputMode="numeric"
                    pattern="[1-9][0-9]*"
                    required
                    value={id}
                    onChange={(event) => setId(event.target.value)}
                    aria-describedby="id-hint"
                  />
                  <small id="id-hint">
                    Example: {mode === "adoption" ? "14" : "100724"}
                  </small>
                </div>
              )}
              <button
                className="primary"
                type="submit"
                disabled={state.phase === "loading"}
              >
                <Icon type="search" />
                {mode === "all" ? "View all adoptions" : "Find records"}
              </button>
            </form>
            <p className="data-note">
              Demonstration dataset. Records and institutions are fictional.
            </p>
          </aside>
          <section className="results" aria-labelledby="results-title">
            <div className="results-header">
              <div>
                <h2 id="results-title">Adoption records</h2>
                <p role="status" aria-live="polite">
                  {status}
                </p>
              </div>
              {state.status && (
                <span className="http-status">HTTP {state.status}</span>
              )}
            </div>
            {state.phase === "idle" && (
              <div className="empty">
                <Icon type="book" />
                <h3>Discover the catalogue</h3>
                <p>
                  Choose a search option and retrieve records from the academic
                  adoption register.
                </p>
              </div>
            )}
            {state.phase === "loading" && (
              <div className="empty">
                <p>Connecting to the adoption register…</p>
              </div>
            )}
            {state.phase === "error" && (
              <div className="empty error" role="alert">
                <h3>Unable to retrieve records</h3>
                <p>{state.error}. Check the ID or try again.</p>
              </div>
            )}
            {state.phase === "success" &&
              (state.rows.length ? (
                <div
                  className="table-wrap"
                  tabIndex={0}
                  role="region"
                  aria-label="Scrollable adoption records"
                >
                  <table>
                    <caption className="sr-only">
                      Textbook adoptions in chronological order
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Textbook / course</th>
                        <th scope="col">University</th>
                        <th scope="col">Adoption date</th>
                        <th scope="col">ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {state.rows.map((row) => (
                        <tr key={row.AdoptionID}>
                          <td>
                            <strong>{row.BookTitle}</strong>
                            <small>{row.CourseCode}</small>
                          </td>
                          <td>
                            {row.UniversityName}
                            <small>{row.UniversityID}</small>
                          </td>
                          <td>
                            <time dateTime={row.AdoptionDate}>
                              {row.AdoptionDate}
                            </time>
                          </td>
                          <td className="record-id">#{row.AdoptionID}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty">
                  <h3>No matching adoptions</h3>
                  <p>Try a different university ID.</p>
                </div>
              ))}
            {state.url && (
              <div className="api-note">
                <span>GET</span> <code>{state.url}</code>
              </div>
            )}
          </section>
        </section>
      </main>
      <footer className="shell footer">
        <span>University Textbook Portal</span>
        <span>Academic demonstration · COP3851</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
