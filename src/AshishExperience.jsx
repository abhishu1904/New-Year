
import { useState } from "react";
import "./AshishExperience.css";

const notes = [
    {
        id: 1,
        title: "From Classmates to Friends Again",
        icon: "📚",
        message:
            "Remember Saraswati Shishu Vidyamandir? We studied together until class 3, then life took us in different directions. We lost contact, and I never imagined we'd meet again in Bhadrak Autonomous College, in the BCA department. Life really has its own surprises!"
    },
    {
        id: 2,
        title: "My Go-To Person",
        icon: "🤝",
        message:
            "From sharing notes and discussing study queries to preparing for exams and even checking exam timings, you're always someone I can count on. Your help has made my college journey easier."
    },
    {
        id: 3,
        title: "More Than a Friend",
        icon: "🧭",
        message:
            "You're not just a friend to me. You're a guide, a brother and a helper. You're someone with whom I can share almost everything without hesitation. I'm genuinely lucky to have a friend like you."
    },
    {
        id: 4,
        title: "No Thank You Needed",
        icon: "❤️",
        message:
            "I may never say thank you for everything you do, but that doesn't mean I don't value it. Some friendships are beyond formal thank-yous. I hope you always know how much your presence means to me."
    }
];

function AshishExperience() {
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
                className={`ashish-note-card note-${note.id} ${isFlipped ? "flipped" : ""}`}
            >
                <div className="ashish-note-inner">

                    <div className="ashish-note-front">
                        <span>{note.icon}</span>
                        <h3>{note.title}</h3>
                        <small>OPEN MEMORY ↗</small>

                        <button onClick={() => toggleNote(note.id)}>
                            Open Note
                        </button>
                    </div>

                    <div className="ashish-note-back">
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
        <main className="ashish-page">

            {showFinalPage ? (


                <section className="ashish-final-page">
                    <div className="ashish-final-content">

                        <span className="ashish-final-icon">🤝</span>

                        <p className="ashish-eyebrow">
                            A FRIENDSHIP WORTH REMEMBERING
                        </p>

                        <h1>To My Brother, Ashish</h1>

                        <h2>Dear Ashish,</h2>

                        <p>
                            Who would have thought that two classmates from class 3
                            would meet again after so many years and build such a
                            strong friendship?
                        </p>

                        <p>
                            We've shared notes, study discussions, exam stress,
                            last-minute preparations and countless conversations.
                            You've been more than a friend — a guide, a brother
                            and someone I can always count on.
                        </p>

                        <p>
                            This year, we'll graduate and complete another chapter
                            of our lives. After that, we might go our separate ways,
                            get busy with our own journeys, and our meetings and
                            conversations may become less frequent.
                        </p>

                        <p>
                            I can't promise we'll always stay in touch every day,
                            but I genuinely hope we never become strangers again.
                        </p>

                        <p>
                            I wish you success, happiness and everything you're
                            working hard for. May you achieve great things in life,
                            and whenever we meet again, may we still have the same
                            old friendship, silly conversations and countless
                            stories to share.
                        </p>

                        <p>
                            And bro, I may never say thank you for everything,
                            but I'll always value what you've done for me.
                        </p>

                        <div className="ashish-final-divider">
                            ★ · ★ · ★
                        </div>

                        <h3>Happy New Year 2027, Brother! ❤️</h3>

                        <span className="ashish-signature">
                            Here's to our graduation, new beginnings and a
                            friendship that I hope lasts for years.
                        </span>

                    </div>
                </section>


            ) : (

                <div className={changingPage ? "ashish-page-fade" : ""}>

                    <header className="ashish-header">
                        <p>A LITTLE COLLECTION OF MEMORIES</p>
                        <h1>For Ashish <span>✦</span></h1>
                        <p className="ashish-subtitle">
                            From childhood classmates to brothers by friendship.
                        </p>
                    </header>

                    <section className="ashish-layout">

                        <div className="ashish-notes-column">
                            {notes.slice(0, 2).map(renderNote)}
                        </div>

                        <div className="ashish-photo-section">
                            <div className="ashish-photo-frame">
                                <img
                                    src={`${import.meta.env.BASE_URL}images/ashish.jpeg`}
                                    alt="Ashish"
                                />
                            </div>

                            <h2>My Brother, My Friend</h2>
                            <p>Some connections find their way back.</p>
                        </div>

                        <div className="ashish-notes-column">
                            {notes.slice(2, 4).map(renderNote)}
                        </div>

                    </section>

                    <button
                        className="ashish-final-button"
                        onClick={goToFinalPage}
                        disabled={changingPage}
                    >
                        ONE LAST MEMORY <span>→</span>
                    </button>

                    <footer className="ashish-footer">
                        MADE WITH FRIENDSHIP & GRATITUDE ★
                    </footer>

                </div>

            )}

        </main>
    );
}

export default AshishExperience;
