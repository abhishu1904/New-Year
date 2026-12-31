
import { useState } from "react";
import "./BeboExperience.css";

const notes = [
    {
        id: 1,
        title: "Hello, Little Trouble!",
        icon: "💌",
        message:
            "Heyyy Bebo! Welcome to your little corner! First of all, don't let that innocent face fool anyone. I know exactly how much mischief is hiding inside that tiny human! 😂 Anyway, this little scrapbook is made especially for you. So sit back, enjoy, and don't forget to smile!"
    },
    {
        id: 2,
        title: "Something Special",
        icon: "🌷",
        message:
            "You are such a sweet, adorable and precious little person. Your smile can make an ordinary day brighter. Keep being curious, keep laughing, and never stop being your wonderfully mischievous self. You deserve lots of happiness and all the good things life has to offer!"
    },
    {
        id: 3,
        title: "My Little Angel",
        icon: "👼",
        message:
            "Always remember that you are special. Believe in yourself, follow your dreams, and never let anyone make you feel less than amazing. May your life be filled with happiness, beautiful memories and countless reasons to smile. Keep shining, little angel! ❤️"
    }
];

function BeboExperience() {
    const [flippedNotes, setFlippedNotes] = useState([]);
    const [showNewYearPage, setShowNewYearPage] = useState(false);
    const [transitioning, setTransitioning] = useState(false);

    function toggleNote(id) {
        setFlippedNotes((previous) =>
            previous.includes(id)
                ? previous.filter((noteId) => noteId !== id)
                : [...previous, id]
        );
    }

    function goToNextPage() {
        if (transitioning) return;

        setTransitioning(true);

        setTimeout(() => {
            setShowNewYearPage(true);
        }, 2500);

        setTimeout(() => {
            setTransitioning(false);
        }, 7500);
    }

    return (
        <main className={`bebo-page ${transitioning ? "page-transitioning" : ""}`}>

            {/* FLOWER TRANSITION */}
            {transitioning && (
                <div className="flower-shower">
                    {Array.from({ length: 45 }).map((_, index) => (
                        <span
                            key={index}
                            className="falling-flower"
                            style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${3 + Math.random() * 3}s`,
                                fontSize: `${16 + Math.random() * 22}px`,
                            }}
                        >
                            {["🌸", "🌷", "🌼", "🌺", "💮"][index % 5]}
                        </span>
                    ))}
                </div>
            )}

            {/* PAGE 1 */}
            {!showNewYearPage && (
                <>
                    <header className="bebo-header">
                        <p>A LITTLE SCRAPBOOK MADE WITH LOVE</p>
                        <h1>For Bebo <span>♡</span></h1>
                    </header>

                    <section className={`bebo-scrapbook ${transitioning ? "fade-away" : ""}`}>

                        <div className="bebo-photo-section">
                            <div className="bebo-photo-frame">
                                <img src={`${import.meta.env.BASE_URL}images/Bebo.jpg`} alt="Bebo" />
                            </div>

                            <h2>Our Little Angel ✨</h2>
                            <p>A little sunshine with a lot of mischief.</p>
                        </div>

                        <div className="bebo-notes-section">
                            {notes.map((note) => {
                                const isFlipped = flippedNotes.includes(note.id);

                                return (
                                    <div
                                        key={note.id}
                                        className={`bebo-note-card note-${note.id} ${isFlipped ? "flipped" : ""}`}
                                    >
                                        <div className="bebo-note-inner">

                                            <div className="bebo-note-front">
                                                <span>{note.icon}</span>
                                                <h3>{note.title}</h3>
                                                <small>OPEN NOTE ↗</small>

                                                <button
                                                    onClick={() => toggleNote(note.id)}
                                                    aria-label={`Open ${note.title}`}
                                                >
                                                    Open Note
                                                </button>
                                            </div>

                                            <div className="bebo-note-back">
                                                <span>{note.icon}</span>
                                                <h3>{note.title}</h3>
                                                <p>{note.message}</p>

                                                <button
                                                    onClick={() => toggleNote(note.id)}
                                                    aria-label={`Close ${note.title}`}
                                                >
                                                    FOLD BACK ↶
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                    </section>

                    <button
                        className={`bebo-next-page ${transitioning ? "fade-away" : ""}`}
                        onClick={goToNextPage}
                        disabled={transitioning}
                    >
                        NEXT PAGE <span>→</span>
                    </button>
                </>
            )}

            {/* PAGE 2 — NEW YEAR */}
            {showNewYearPage && (
                <section className="bebo-newyear-page">

                    <div className="newyear-decoration decoration-one">🌸</div>
                    <div className="newyear-decoration decoration-two">🌷</div>
                    <div className="newyear-decoration decoration-three">✨</div>

                    <div className="newyear-content">

                        <p className="newyear-small-heading">
                            A LITTLE WISH JUST FOR YOU
                        </p>

                        <h1>
                            Happy New Year
                            <span>2027</span>
                        </h1>

                        <div className="newyear-flower">🌷</div>

                        <h2>Dear Bebo,</h2>

                        <p className="newyear-message">
                            A brand-new year is here, little sunshine!
                            May 2027 bring you endless happiness,
                            beautiful surprises and countless reasons
                            to smile.
                        </p>

                        <div className="newyear-wishes">

                            <div className="wish-card">
                                <span>🌈</span>
                                <h3>Lots of Happiness</h3>
                                <p>May your days be full of laughter and sunshine.</p>
                            </div>

                            <div className="wish-card">
                                <span>📚</span>
                                <h3>Wonderful Success</h3>
                                <p>Keep learning, growing and doing your best.</p>
                            </div>

                            <div className="wish-card">
                                <span>🦋</span>
                                <h3>Beautiful Dreams</h3>
                                <p>Be brave enough to dream and believe in yourself.</p>
                            </div>

                        </div>

                        <div className="newyear-final-message">
                            <p>
                                And please, never stop being that cute little
                                troublemaker who makes everyone smile! 😂
                            </p>

                            <h3>Keep shining, my little angel! ❤️</h3>
                            <span>With lots of love and blessings ♡</span>
                        </div>

                        <div className="newyear-footer">
                            MADE ESPECIALLY FOR BEBO 🌸
                        </div>

                    </div>
                </section>
            )}

        </main>
    );
}

export default BeboExperience;
