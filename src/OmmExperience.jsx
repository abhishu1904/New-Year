
import { useState } from "react";
import "./OmmExperience.css";

const notes = [
    {
        id: 1,
        emoji: "😎",
        title: "The Intelligent One",
        message:
            "Bhai, tu hai toh dimaag wala... maana padega! Kabhi-kabhi teri intelligence dekhkar lagta hai ki sach mein kuch toh baat hai tere andar.",
    },
    {
        id: 2,
        emoji: "🤦‍♂️",
        title: "But Ek Number Ka...",
        message:
            "Tu dost achha hai, par ek number ka madarchod bhi hai. 😂 Teri harkatein kabhi-kabhi samajh ke bahar hoti hain. Lekin apna banda hai tu!",
    },
    {
        id: 3,
        emoji: "🤝",
        title: "Friendship Matters",
        message:
            "Mazaak aur bakchodi apni jagah, lekin dosti apni jagah. Khush reh, aise hi mast reh aur apne goals ke peeche laga reh.",
    },
    {
        id: 4,
        emoji: "🌍",
        title: "One Big Dream",
        message:
            "Bas ab duniya dekhni hai! Naye places, naye experiences aur dher saari adventures. Hopefully 2027 tera travel year ban jaaye!",
    },
];

export default function OmmExperience() {
    const [flippedNotes, setFlippedNotes] = useState([]);
    const [showFinalPage, setShowFinalPage] = useState(false);
    const [changingPage, setChangingPage] = useState(false);

    const toggleNote = (id) => {
        setFlippedNotes((prev) =>
            prev.includes(id)
                ? prev.filter((noteId) => noteId !== id)
                : [...prev, id]
        );
    };

    const goToFinalPage = () => {
        setChangingPage(true);

        setTimeout(() => {
            setShowFinalPage(true);
            setChangingPage(false);
        }, 700);
    };

    const renderNote = (note) => (
        <div
            className={`omm-note ${flippedNotes.includes(note.id) ? "flipped" : ""}`}
            key={note.id}
            onClick={() => toggleNote(note.id)}
        >
            <div className="omm-note-inner">
                <div className="omm-note-front">
                    <span className="omm-note-emoji">{note.emoji}</span>
                    <h3>{note.title}</h3>
                    <p>Tap to open</p>
                    <span className="omm-tap-icon">✦</span>
                </div>

                <div className="omm-note-back">
                    <span className="omm-note-emoji">{note.emoji}</span>
                    <h3>{note.title}</h3>
                    <p>{note.message}</p>
                    <span className="omm-close-hint">Tap to close</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className={`omm-experience ${changingPage ? "omm-fade-out" : ""}`}>
            {!showFinalPage ? (
                <section className="omm-main-page">
                    <header className="omm-header">
                        <span className="omm-top-label">A LITTLE NEW YEAR SURPRISE</span>
                        <h1>For Omm 😎</h1>
                        <p>One friend, unlimited bakchodi!</p>
                    </header>

                    <div className="omm-scrapbook">
                        <div className="omm-notes-column">
                            {notes.slice(0, 2).map(renderNote)}
                        </div>

                        <div className="omm-photo-section">
                            <div className="omm-photo-frame">
                                <img src={`${import.meta.env.BASE_URL}images/Omm.jpeg`} alt="Omm" />
                            </div>

                            <h2>Mr. World Tour 🌍</h2>
                            <p>Future traveller in the making ✈️</p>
                            <span className="omm-photo-decoration">★</span>
                        </div>

                        <div className="omm-notes-column">
                            {notes.slice(2, 4).map(renderNote)}
                        </div>
                    </div>

                    <button className="omm-next-button" onClick={goToFinalPage}>
                        One Last Thing →
                    </button>

                    <footer className="omm-footer">
                        Made with friendship, memories & a little madness ❤️
                    </footer>
                </section>
            ) : (
                <section className="omm-final-page">
                    <div className="omm-final-content">
                        <span className="omm-final-icon">🌍✈️</span>
                        <p className="omm-final-subtitle">A NEW YEAR, NEW ADVENTURES</p>

                        <h1>Happy New Year 2027, Omm!</h1>

                        <div className="omm-final-message">
                            <p>
                                Tu dost achha hai, par ek number ka madarchod bhi hai.
                                😂 Aise hi rehna, bhai!
                            </p>

                            <p>
                                Meri wish hai ki 2027 mein tu apna world tour kare.
                                Duniya ghoom, naye places explore kar, khoob enjoy kar
                                aur apni life ke best memories bana.
                            </p>

                            <p>
                                Tere saare dreams poore hon aur aane wala saal tere liye
                                happiness, success aur adventures lekar aaye.
                            </p>
                        </div>

                        <div className="omm-world-tour">
                            <span>🌎</span>
                            <h2>2027: The World Is Waiting!</h2>
                            <span>🛫</span>
                        </div>

                        <p className="omm-final-love">Stay crazy, stay happy, brother! ❤️</p>
                    </div>
                </section>
            )}
        </div>
    );
}
