
import { useEffect, useState } from "react";
import "./AbhipsaExperience.css";

function AbhipsaExperience() {
    const [showMain, setShowMain] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowMain(true);
        }, 7500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <main className="abhipsa-experience">

            {!showMain && (
                <section className="flower-intro">
                    <svg
                        className="flower-svg"
                        viewBox="0 0 360 500"
                        preserveAspectRatio="xMidYMid meet"
                        aria-label="A pink flower growing and blooming"
                    >
                        {/* STEM */}
                        <path
                            className="flower-stem"
                            d="M180 480 C175 400 185 330 180 245"
                        />

                        {/* LEFT LEAVES */}
                        <path className="flower-leaf leaf-one"
                            d="M178 420 Q105 395 75 330 Q145 335 178 420Z"
                        />

                        <path className="flower-leaf leaf-two"
                            d="M180 365 Q225 295 285 290 Q265 355 180 365Z"
                        />

                        <path className="flower-leaf leaf-three"
                            d="M178 460 Q115 435 45 420 Q95 490 178 460Z"
                        />

                        <path className="flower-leaf leaf-four"
                            d="M182 405 Q245 370 315 390 Q260 435 182 405Z"
                        />

                        <path className="flower-leaf leaf-five"
                            d="M180 320 Q125 275 115 225 Q180 255 180 320Z"
                        />

                        {/* FLOWER BUD */}

                        <g className="flower-bud">
                            {/* Back petals */}
                            <path
                                className="flower-petal petal-back-left"
                                d="M180 250 C125 220 115 155 155 115 C185 150 195 210 180 250Z"
                            />

                            <path
                                className="flower-petal petal-back-right"
                                d="M180 250 C235 220 245 155 205 115 C175 150 165 210 180 250Z"
                            />

                            {/* Left opening petal */}
                            <path
                                className="flower-petal petal-left"
                                d="M180 250 C130 220 105 155 145 110 C175 145 190 205 180 250Z"
                            />

                            {/* Right opening petal */}
                            <path
                                className="flower-petal petal-right"
                                d="M180 250 C230 220 255 155 215 110 C185 145 170 205 180 250Z"
                            />

                            {/* Center petal */}
                            <path
                                className="flower-petal petal-center"
                                d="M180 250 C145 195 150 105 180 75 C210 105 215 195 180 250Z"
                            />
                        </g>

                    </svg>

                    <p className="flower-intro-text">
                        Something beautiful is growing...
                    </p>
                </section>
            )}


            {showMain && (
                <>
                    {currentPage === 1 && (
                        <section className="love-page">

                            <div className="love-page-heading">
                                <span>♡ A LETTER FROM MY HEART ♡</span>
                                <h1>Hey Babe...</h1>
                                <p>To my favourite person, my Liebe ❤️</p>
                            </div>

                            <div className="love-content">

                                <div className="love-photo-wrapper">
                                    <div className="love-photo-frame">
                                        <img
                                            src={`${import.meta.env.BASE_URL}images/Abhipsa-love.png`}
                                            alt="My beautiful Liebe"
                                        />
                                    </div>
                                    <p className="photo-caption">
                                        My prettiest girl ♡
                                    </p>
                                </div>

                                <article className="love-letter">
                                    <p>
                                        It took me almost 1.5 years to truly realise and
                                        accept that you're actually my girlfriend and
                                        that you're really here with me.
                                    </p>

                                    <p>
                                        Honestly, I never even dreamt that I would find
                                        someone as cute, sweet, understanding and
                                        friendly as you. Someone whom I could actually
                                        imagine as my wife someday.
                                    </p>

                                    <p>
                                        Sometimes, I just sit quietly and wonder...
                                        Is this real life? Am I living in a fairytale
                                        or just dreaming? Or is some friend secretly
                                        pranking me by making all of this up? 😂
                                    </p>

                                    <p>
                                        Because seriously, baby, I'm still damn
                                        overwhelmed by the fact that
                                        <strong> YOU ARE MINE NOW.</strong>
                                    </p>

                                    <p>
                                        It's still so unreal to me. Like, how did I
                                        get this lucky? How did someone like you
                                        become such a special part of my life?
                                    </p>

                                    <p>
                                        I don't think I'll ever find the perfect words
                                        to explain how fortunate I feel to have you.
                                    </p>

                                    <p>
                                        You're not just another girl in my life.
                                        You're different. You're special. So, so
                                        special to me.
                                    </p>

                                    <p className="love-ending">
                                        And if there's one thing I never want you
                                        to doubt, it's this...
                                    </p>

                                    <h2>I LOVE YOU, BABY. ❤️</h2>

                                    <p className="love-final-line">
                                        More than I can ever properly put into words.
                                    </p>
                                </article>

                            </div>

                            <div className="love-next-area">
                                <p>And baby... there's something else I want to confess. 😏</p>
                                <button
                                    className="love-next-button"
                                    onClick={() => setCurrentPage(2)}
                                >
                                    There's More... →
                                </button>
                            </div>

                            <div className="love-footer">
                                MADE WITH ALL MY LOVE ♡
                            </div>

                        </section>
                    )}

                    {currentPage === 2 && (
                        <section className="private-page">
                            <div className="private-heading">
                                <span>A LITTLE MORE HONESTY ♡</span>
                                <h1>My Horny Little Brat... 😈❤️</h1>
                                <p>Behind that innocent smile... there's another side.</p>
                            </div>

                            <div className="private-layout">
                                <div className="private-photos">
                                    <div className="private-photo-card">
                                        <img
                                            src={`${import.meta.env.BASE_URL}images/Abhipsa-sexy1.jpg`}
                                            alt="Private photo of Liebe"
                                        />
                                        <span>My beautiful troublemaker ♡</span>
                                    </div>

                                    <div className="private-photo-card">
                                        <img
                                            src={`${import.meta.env.BASE_URL}images/Abhipsa-sexy1.png`}
                                            alt="Private photo of Liebe"
                                        />
                                        <span>My favourite distraction 😈</span>
                                    </div>
                                </div>

                                <article className="private-letter">
                                    <h2>My other favourite side of you...</h2>

                                    <p>
                                        You are the perfect combo of day devotee, night sexy.
                                        Din mein ekdum sanskari nari sabke saamne, aur raat mein
                                        daddy's sextoy, whore, slut.
                                    </p>

                                    <p>
                                        Like the respectful love with disrespectful and humiliating
                                        sex. You always beg for the brutal thrusts and high-intensity
                                        sex with dirty words.
                                    </p>

                                    <p>
                                        Honestly, I really love this nature of yours, and I love
                                        this side of yours the most.
                                    </p>

                                    <p>
                                        I want to fuck you hard like my whore. Your sexy boobs...
                                        literally make me uncontrollable. Your sexy ass, want to
                                        spank it all night, and your black pussy cat... I want to
                                        destroy that virgin cat.
                                    </p>

                                    <p className="private-ending">
                                        You really are my favourite kind of trouble. 😈❤️
                                    </p>
                                </article>
                            </div>

                            <button
                                className="private-next-button"
                                onClick={() => setCurrentPage(3)}
                            >
                                One Last Surprise... ❤️ →
                            </button>
                        </section>
                    )}


                    {currentPage === 3 && (
                        <section className="final-love-page">
                            <div className="final-glow"></div>

                            <div className="final-love-content">
                                <span className="final-small">A NEW YEAR, A NEW CHAPTER ♡</span>

                                <div className="final-heart">❤️</div>

                                <h1>Happy New Year</h1>
                                <h2>2027, My Liebe! ✨</h2>

                                <p className="final-message">
                                    Another year begins, and all I want is to keep making
                                    beautiful memories with you.
                                </p>

                                <p className="final-message">
                                    More laughs, more silly fights, more adventures,
                                    more hugs, more kisses and countless moments together.
                                </p>

                                <p className="final-message">
                                    I don't know exactly what 2027 has planned for us,
                                    but I know one thing — I want you beside me through it all.
                                </p>

                                <h3>It's always going to be you. ❤️</h3>

                                <div className="final-signature">
                                    Forever yours,<br />
                                    Your Himansu ❤️
                                </div>

                                <div className="final-stars">✦　♡　✧　♡　✦</div>
                            </div>
                        </section>
                    )}


                </>
            )}


        </main>
    );
}

export default AbhipsaExperience;
