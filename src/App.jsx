import { useState, useEffect } from "react";
import "./App.css";
import BeboExperience from "./BeboExperience";
import AnnuExperience from "./AnnuExperience";
import AshishExperience from "./AshishExperience";
import NishaExperience from "./NishaExperience";
import OmmExperience from "./OmmExperience";
import SubhasmitaExperience from "./SubhasmitaExperience";
import AbhipsaExperience from "./AbhipsaExperience";

const people = [
  { id: 1, name: "Abhipsa", description: "A little world made for you.", icon: "💗" },
  { id: 2, name: "Annu", description: "A little sister, a lot of love.", icon: "🌸" },
  { id: 3, name: "Ashish", description: "Childhood forgotten friends, great memories.", icon: "🤝" },
  { id: 4, name: "Bebo", description: "A little mischief, a lot of affection.", icon: "🧸" },
  { id: 5, name: "Nisha", description: "A friendship like family.", icon: "🦋" },
  { id: 6, name: "Omm Prakash", description: "College days and endless fun.", icon: "😎" },
  { id: 7, name: "Subhasmita", description: "A special New Year surprise from both of us.", icon: "🎀" },
];

function checkPassword(personId, password) {
  switch (personId) {
    case 1: return password === "#love#xxx";
    case 2: return password === "#anu#mummy";
    case 3: return password === "#ashish#bauna";
    case 4: return password === "#bebo#cutie";
    case 5: return password === "#nisha#cutie";
    case 6: return password === "#omm#ITM";
    case 7: return password === "#behen#bestie";
    default: return false;
  }
}

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [enteredPassword, setEnteredPassword] = useState("");
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  function openFolder(person) {
    setSelectedPerson(person);
    setEnteredPassword("");
    setError("");
    setUnlocked(false);
  }

  function goBack() {
    setSelectedPerson(null);
    setEnteredPassword("");
    setError("");
    setUnlocked(false);
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();

    if (checkPassword(selectedPerson.id, enteredPassword)) {
      setUnlocked(true);
      setError("");
    } else {
      setError("ACCESS DENIED! Wrong password. Try again.");
      setEnteredPassword("");
    }
  }

  if (showIntro) {
    return (
      <main className="intro-screen">
        <div className="intro-stars"></div>
        <div className="intro-content">
          <p className="intro-small">A NEW BEGINNING AWAITS</p>

          <h1 className="intro-title" aria-label="Happy New Year 2027">
            <span className="intro-word">
              {"HAPPY".split("").map((letter, i) => (
                <span className="intro-letter" style={{ "--i": i }} key={i}>
                  {letter}
                </span>
              ))}
            </span>

            <span className="intro-word">
              {"NEW YEAR".split("").map((letter, i) => (
                <span className="intro-letter" style={{ "--i": i + 5 }} key={i}>
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </span>

            <span className="intro-year">2027</span>
          </h1>

          <div className="intro-line"></div>
        </div>
      </main>
    );
  }

  if (selectedPerson) {
    if (unlocked && selectedPerson.id === 1) {
      return <AbhipsaExperience />;
    }
    if (unlocked && selectedPerson.id === 2) {
      return <AnnuExperience />;
    }
    if (unlocked && selectedPerson.id === 3) {
      return <AshishExperience />;
    }
    if (unlocked && selectedPerson.id === 4) {
      return <BeboExperience />;
    }
    if (unlocked && selectedPerson.id === 5) {
      return <NishaExperience />;
    }
    if (unlocked && selectedPerson.id === 6) {
      return <OmmExperience />;
    }
    if (unlocked && selectedPerson.id === 7) {
      return <SubhasmitaExperience />;
    }
    return (
      <main className="access-screen">
        <button className="back-button" onClick={goBack}>
          ← Back to Directory
        </button>

        <div className="access-content">
          <div className="access-icon">{selectedPerson.icon}</div>

          {unlocked ? (
            <>
              <p>YOUR PERSONAL EXPERIENCE</p>
              <h1>Welcome, {selectedPerson.name}!</h1>
              <p>Your little surprise is waiting...</p>

              <div className="access-placeholder">
                <span>🎉</span>
                <p>Personal experience coming next!</p>
              </div>
            </>
          ) : (
            <>
              <p>RESTRICTED PERSONAL ACCESS</p>
              <h1>Hello, {selectedPerson.name}!</h1>
              <p>Enter your secret password to unlock your surprise.</p>

              <form className="password-form" onSubmit={handlePasswordSubmit}>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password..."
                    value={enteredPassword}
                    onChange={(event) => {
                      setEnteredPassword(event.target.value);
                      setError("");
                    }}
                    autoFocus
                    required
                  />

                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "🙈 Hide" : "👁️ Show"}
                  </button>
                </div>

                <button type="submit">
                  UNLOCK MY SURPRISE 🔓
                </button>
              </form>

              {error && <p className="password-error">{error}</p>}
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="directory-screen">
      <div className="star-field" aria-hidden="true">
        <span className="firework firework-one">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} style={{ "--angle": `${i * 20}deg` }} />
          ))}
        </span>

        <span className="firework firework-two">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} style={{ "--angle": `${i * 20}deg` }} />
          ))}
        </span>

        <span className="firework firework-three">
          {Array.from({ length: 20 }, (_, i) => (
            <i key={i} style={{ "--angle": `${i * 20}deg` }} />
          ))}
        </span>
      </div>

      <header className="directory-header">
        <p className="eyebrow">A BRAND NEW BEGINNING</p>
        <h1>One New Year<span>.</span></h1>
        <p className="subtitle">Different people. Different stories.</p>
      </header>

      <section className="people-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PERSONAL COLLECTION</p>
            <h2>Choose Your Folder</h2>
          </div>
          <span className="folder-count">
            {String(people.length).padStart(2, "0")} FOLDERS
          </span>
        </div>

        <div className="people-grid">
          {people.map((person, index) => (
            <button
              className="person-folder"
              key={person.id}
              style={{ "--delay": `${index * 100}ms` }}
              onClick={() => openFolder(person)}
            >
              <div className="folder-top">
                <span className="folder-tab"></span>
                <span className="folder-number">
                  FILE_0{person.id}
                </span>
              </div>

              <div className="folder-icon">{person.icon}</div>
              <h3>{person.name}</h3>
              <p>{person.description}</p>

              <div className="folder-bottom">
                <span>OPEN FOLDER</span>
                <span>↗</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <footer className="directory-footer">
        MADE WITH LOVE • ONE NEW YEAR 2027
      </footer>
    </main>
  );
}

export default App;