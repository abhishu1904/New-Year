
import { useState } from "react";
import "./SubhasmitaExperience.css";

const messages = [
    {
        id: 1,
        side: "Her Side",
        emoji: "💌",
        title: "From Her Heart",
        message: (
            <>
                Happy New Year, bestie!
                <br /><br />
                I honestly feel just as lucky to have found you on this journey.
                I hope this year brings you all the happiness, success and love you deserve.
                <br /><br />
                No matter how much life changes or where we end up, I hope we always
                find our way back to each other. Here's to more silly conversations,
                unforgettable memories and a friendship that only grows stronger with time.
                <br /><br />
                So grateful to have you in my life. Love you loads! 🫶
            </>
        ),
    },
    {
        id: 2,
        side: "My Side",
        emoji: "❤️",
        title: "A Few Words From Me",
        message: (
            <>
                Hey Subhasmita!
                <br /><br />
                I honestly don't know what to say because I don't know you that well
                yet, and we've met only once. But that one meeting during Saraswati
                Puja was genuinely memorable.
                <br /><br />
                I heard there has been a little misunderstanding between you and Kalyan.
                I hope everything gets sorted out and things become okay between you two.
                <br /><br />
                I wish you keep growing, achieve great things and become successful in life.
                <br /><br />
                And lastly, please yaar, ek MNC khol de aur mujhe usmein job de dena! 😭😂
            </>
        ),
    },
];

export default function SubhasmitaExperience() {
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

    return (
        <div className={`subhasmita-experience ${changingPage ? "subhasmita-fade-out" : ""}`}>
            {!showFinalPage ? (
                <section className="subhasmita-main-page">

                    <header className="subhasmita-header">
                        <span className="subhasmita-top-label">
                            TWO HEARTS, TWO MESSAGES
                        </span>

                        <h1>For Subhasmita 💗</h1>

                        <p>A little surprise from both of us...</p>
                    </header>

                    <div className="subhasmita-scrapbook">

                        {/* HER SIDE */}
                        <div
                            className={`subhasmita-note her-note ${flippedNotes.includes(1) ? "flipped" : ""
                                }`}
                            onClick={() => toggleNote(1)}
                        >
                            <div className="subhasmita-note-inner">
                                <div className="subhasmita-note-front">
                                    <span>❤️</span>
                                    <h2>Abhipsa</h2>
                                    <p>A message from her heart</p>
                                    <small>Tap to open ✦</small>
                                </div>

                                <div className="subhasmita-note-back">
                                    <h2>Abhipsa 🫶</h2>
                                    <div className="subhasmita-message">
                                        {messages[0].message}
                                    </div>
                                    <small>Tap to close</small>
                                </div>
                            </div>
                        </div>

                        {/* CENTRE PHOTO */}
                        <div className="subhasmita-photo-section">
                            <div className="subhasmita-photo-frame">
                                <img
                                    src={`${import.meta.env.BASE_URL}images/Subhasmita.jpg`}
                                    alt="Subhasmita"
                                />
                            </div>

                            <h2>Subhasmita</h2>
                            <p>A beautiful part of our journey 🌷</p>
                            <span className="subhasmita-photo-star">✧</span>
                        </div>

                        {/* MY SIDE */}
                        <div
                            className={`subhasmita-note my-note ${flippedNotes.includes(2) ? "flipped" : ""
                                }`}
                            onClick={() => toggleNote(2)}
                        >
                            <div className="subhasmita-note-inner">
                                <div className="subhasmita-note-front">
                                    <span>💙</span>
                                    <h2>Himansu</h2>
                                    <p>A few words from me</p>
                                    <small>Tap to open ✦</small>
                                </div>

                                <div className="subhasmita-note-back">
                                    <h2>Himansu</h2>
                                    <div className="subhasmita-message">
                                        {messages[1].message}
                                    </div>
                                    <small>Tap to close</small>
                                </div>
                            </div>
                        </div>

                    </div>

                    <button
                        className="subhasmita-next-button"
                        onClick={goToFinalPage}
                    >
                        Our Final Wish →
                    </button>

                    <footer className="subhasmita-footer">
                        Made with love, friendship and memories ❤️
                    </footer>

                </section>
            ) : (

                /* FINAL PAGE */
                <section className="subhasmita-final-page">
                    <div className="subhasmita-final-content">

                        <span className="subhasmita-final-icon">💗✨</span>

                        <p className="subhasmita-final-subtitle">
                            A LITTLE WISH FROM BOTH OF US
                        </p>

                        <h1>Happy New Year 2027!</h1>

                        <h2>Dear Subhasmita,</h2>

                        <div className="subhasmita-final-message">
                            <p>
                                May this new year bring you endless happiness, success,
                                love and countless beautiful memories.
                            </p>

                            <p>
                                May your friendship grow stronger, your dreams get bigger
                                and every new day give you another reason to smile.
                            </p>

                            <p>
                                No matter where life takes us, we hope the bond and memories
                                we share always remain special.
                            </p>
                        </div>

                        <div className="subhasmita-final-decoration">
                            🌷 &nbsp; Here's to new beginnings &nbsp; 🌷
                        </div>

                        <h3>With lots of love,</h3>
                        <p className="subhasmita-signature">From both of us ❤️</p>

                        <span className="subhasmita-bottom-heart">♡</span>

                    </div>
                </section>
            )}
        </div>
    );
}
