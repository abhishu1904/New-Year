
import { useState } from "react";
import "./AnnuExperience.css";

const notes = [
    {
        id: 1,
        title: "My Little Mummy",
        icon: "💌",
        message:
            "Anu, you may be younger than me in age, but I genuinely respect you as my real mom. You have such a special place in my heart, Mummy. ❤️"
    },
    {
        id: 2,
        title: "You Were There",
        icon: "🌷",
        message:
            "You came into my life during a time when I was struggling with loneliness and depression. Your presence meant more to me than you probably realise. Thank you for being there."
    },
    {
        id: 3,
        title: "More Than a Sister",
        icon: "🦋",
        message:
            "I don't have a real sister, but you are more than a sister to me. With you, I have truly experienced what the bond between a brother and sister feels like."
    },
    {
        id: 4,
        title: "Respect & Love",
        icon: "❤️",
        message:
            "You are so precious to me, Anu. I respect you so much, Mummy, and I love you like a brother loves his sister. Always keep smiling and stay the wonderful person you are."
    }
];

function AnnuExperience() {
    const [flippedNotes, setFlippedNotes] = useState([]);
    const [showFinalPage, setShowFinalPage] = useState(false);
    const [changingPage, setChangingPage] = useState(false);

    function goToFinalPage() {
        if (changingPage) return;

        setChangingPage(true);

        setTimeout(() => {
            setShowFinalPage(true);
            setChangingPage(false);
        }, 700);
    }

    function toggleNote(id) {
        setFlippedNotes((previous) =>
            previous.includes(id)
                ? previous.filter((noteId) => noteId !== id)
                : [...previous, id]
        );
    }

    function renderNote(note) {
        const isFlipped = flippedNotes.includes(note.id);

        return (
            <div
                key={note.id}
                className={`annu-note-card note-${note.id} ${isFlipped ? "flipped" : ""}`}
            >
                <div className="annu-note-inner">

                    <div className="annu-note-front">
                        <span>{note.icon}</span>
                        <h3>{note.title}</h3>
                        <small>OPEN NOTE ↗</small>

                        <button onClick={() => toggleNote(note.id)}>
                            Open Note
                        </button>
                    </div>

                    <div className="annu-note-back">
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
        <main className="annu-page">

            {showFinalPage ? (

                <section className="annu-final-page">
                    <div className="annu-final-content">

                        <span className="final-flower">🌸</span>

                        <p className="final-eyebrow">
                            ONE LITTLE WISH FOR THE NEW YEAR
                        </p>

                        <h1>A Little Hope for 2027</h1>

                        <h2>Dear Anu,</h2>

                        <p>
                            I can't promise that everything will go exactly
                            as we wish, but I'll genuinely try my best to
                            meet you in 2027.
                        </p>

                        <p>
                            I hope we get to spend some time together,
                            laugh over silly things, make beautiful memories
                            and create more moments that we'll remember
                            for years.
                        </p>

                        <p>
                            Until then, take care of yourself, keep smiling
                            and never forget how precious you are to me.
                        </p>

                        <div className="final-divider">♡ · ♡ · ♡</div>

                        <h3>Happy New Year, Mummy! ❤️</h3>

                        <span className="final-signature">
                            With lots of respect and love ♡
                        </span>

                    </div>
                </section>

            ) : (

                <div className={changingPage ? "annu-page-fade" : ""}>

                    <header className="annu-header">
                        <p>A LITTLE CORNER MADE WITH LOVE</p>
                        <h1>For Annu <span>♡</span></h1>
                        <p className="annu-subtitle">
                            To my favourite Mummy 🌸
                        </p>
                    </header>

                    <section className="annu-layout">

                        <div className="annu-notes-column">
                            {notes.slice(0, 2).map(renderNote)}
                        </div>

                        <div className="annu-photo-section">
                            <div className="annu-photo-frame">
                                <div className="annu-photo-placeholder">
                                    <img
                                        src={`${import.meta.env.BASE_URL}images/anu.png`}
                                        alt="Annu"
                                    />
                                </div>
                            </div>

                            <h2>My Special Person</h2>
                            <p>A bond beyond ordinary friendship.</p>
                        </div>

                        <div className="annu-notes-column">
                            {notes.slice(2, 4).map(renderNote)}
                        </div>

                    </section>

                    <button
                        className="annu-final-button"
                        onClick={goToFinalPage}
                        disabled={changingPage}
                    >
                        A LITTLE WISH FOR YOU <span>→</span>
                    </button>

                    <footer className="annu-footer">
                        MADE WITH RESPECT, GRATITUDE & LOVE ♡
                    </footer>

                </div>

            )}

        </main>
    );

}

export default AnnuExperience;
