
import { useState } from "react";
import "./NishaExperience.css";

const notes = [
    {
        id: 1,
        title: "A Random GC Friend",
        icon: "🌸",
        message:
            "You were once just a random person I met in an online group chat. I never imagined that someone I met so unexpectedly would become so close to my heart. Sometimes the best connections begin in the most unexpected ways."
    },
    {
        id: 2,
        title: "You Were There",
        icon: "🦋",
        message:
            "When I was going through heartbreak, loneliness and a really difficult phase, you became one of the people who helped me get through it. Your kindness and support meant more than words can explain. I'll always appreciate that."
    },
    {
        id: 3,
        title: "More Than an Online Friend",
        icon: "💗",
        message:
            "I've met so many people through online group chats. Many friendships faded away with time, but you stayed. Today, you're not just an online friend; you're a precious friend and a little sister to me."
    },
    {
        id: 4,
        title: "My Cutest Little Sister",
        icon: "🧸",
        message:
            "You're genuinely one of the cutest and sweetest people I've ever known. I'm so glad that a random GC conversation turned into such a beautiful bond. Never stop being the wonderful person you are."
    }
];

function NishaExperience() {
    const [flippedNotes, setFlippedNotes] = useState([]);
    const [showFinalPage, setShowFinalPage] = useState(false);
    const [changingPage, setChangingPage] = useState(false);

    function toggleNote(id) {
        setFlippedNotes((previous) =>
            previous.includes(id)
                ? previous.filter((noteId) => noteId !== id)
                : [...previous, id]
        );
    }

    function goToFinalPage() {
        if (changingPage) return;

        setChangingPage(true);

        setTimeout(() => {
            setShowFinalPage(true);
            setChangingPage(false);
        }, 700);
    }

    function renderNote(note) {
        const isFlipped = flippedNotes.includes(note.id);

        return (
            <div
                key={note.id}
                className={`nisha-note-card note-${note.id} ${isFlipped ? "flipped" : ""}`}
            >
                <div className="nisha-note-inner">

                    <div className="nisha-note-front">
                        <span>{note.icon}</span>
                        <h3>{note.title}</h3>
                        <small>OPEN LITTLE NOTE ↗</small>

                        <button onClick={() => toggleNote(note.id)}>
                            Open Note
                        </button>
                    </div>

                    <div className="nisha-note-back">
                        <span>{note.icon}</span>
                        <h3>{note.title}</h3>
                        <p>{note.message}</p>

                        <button onClick={() => toggleNote(note.id)}>
                            FOLD BACK ↶
                        </button>
                    </div>

                </div>
            </div>
        );
    }

    return (
        <main className="nisha-page">

            {showFinalPage ? (

                <section className="nisha-final-page">
                    <div className="nisha-final-content">

                        <span className="nisha-final-icon">🌷</span>

                        <p className="nisha-eyebrow">
                            A LITTLE WISH FOR MY LITTLE SISTER
                        </p>

                        <h1>Dear Nisha</h1>

                        <p>
                            I never expected that a random GC friendship
                            would become such an important part of my life.
                        </p>

                        <p>
                            Life wasn't always easy, but I'm grateful
                            that I met you along the way. Thank you for
                            being there, for your kindness, for your
                            little conversations and for being the
                            sweetest little sister.
                        </p>

                        <p>
                            I hope 2027 brings you endless happiness,
                            success, beautiful memories and everything
                            your heart wishes for.
                        </p>

                        <p>
                            No matter how busy life gets or how far we go,
                            I hope this little brother-sister bond always
                            stays special.
                        </p>

                        <div className="nisha-final-divider">
                            ♡ · 🌸 · ♡
                        </div>

                        <h3>Happy New Year, My Cutest Little Sister! ❤️</h3>

                        <span className="nisha-signature">
                            Always stay happy, stay sweet and keep smiling.
                        </span>

                    </div>
                </section>

            ) : (

                <div className={changingPage ? "nisha-page-fade" : ""}>

                    <header className="nisha-header">
                        <p>A LITTLE CORNER MADE WITH LOVE</p>
                        <h1>For Nisha <span>♡</span></h1>
                        <p className="nisha-subtitle">
                            To my sweetest little sister 🌷
                        </p>
                    </header>

                    <section className="nisha-layout">

                        <div className="nisha-notes-column">
                            {notes.slice(0, 2).map(renderNote)}
                        </div>

                        <div className="nisha-photo-section">
                            <div className="nisha-photo-frame">
                                <div className="nisha-photo-placeholder">
                                    <img
                                        src={`${import.meta.env.BASE_URL}images/Nisha.png`}
                                        alt="Nisha"
                                    />

                                </div>
                            </div>

                            <h2>My Sweet Little Sister</h2>
                            <p>A beautiful friendship, an unexpected bond.</p>
                        </div>

                        <div className="nisha-notes-column">
                            {notes.slice(2, 4).map(renderNote)}
                        </div>

                    </section>

                    <button
                        className="nisha-final-button"
                        onClick={goToFinalPage}
                        disabled={changingPage}
                    >
                        A LITTLE WISH FOR YOU <span>→</span>
                    </button>

                    <footer className="nisha-footer">
                        MADE WITH LOVE, CARE & SISTERHOOD ♡
                    </footer>

                </div>

            )}

        </main>
    );
}

export default NishaExperience;
