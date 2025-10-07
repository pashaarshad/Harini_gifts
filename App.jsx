const { useState, useEffect, useRef } = React;

function App() {
    const [showIntro, setShowIntro] = useState(true);
    const [showContent, setShowContent] = useState(false);
    const [confetti, setConfetti] = useState([]);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const audioRef = useRef(null);
    const swiperRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    // Images array (skipping 4.jpg as requested)
    const images = [
        '1.jpg', '2.jpg', '3.jpg', '5.jpg', '6.jpg', 
        '7.jpg', '8.jpg', '9.jpg', '10.jpg', '11.jpg', 
        '12.jpg', '13.jpg'
    ];

    useEffect(() => {
        // Generate confetti
        const confettiArray = Array.from({ length: 50 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 3,
            duration: 3 + Math.random() * 2,
            rotation: Math.random() * 360
        }));
        setConfetti(confettiArray);

        // Auto-rotate gallery
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Initialize Swiper when content is shown
        if (showContent && !swiperRef.current) {
            setTimeout(() => {
                swiperRef.current = new Swiper('.swiper', {
                    effect: 'coverflow',
                    grabCursor: true,
                    centeredSlides: true,
                    slidesPerView: 'auto',
                    coverflowEffect: {
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                    },
                    autoplay: {
                        delay: 3000,
                        disableOnInteraction: false,
                    },
                    loop: true,
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                    },
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                });
            }, 100);
        }
    }, [showContent]);

    useEffect(() => {
        // Scroll animations
        if (showContent) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.scroll-animate').forEach(el => {
                observer.observe(el);
            });

            return () => observer.disconnect();
        }
    }, [showContent]);

    const handleStartClick = () => {
        // Play audio
        if (audioRef.current) {
            audioRef.current.play().then(() => setIsPlaying(true)).catch(err => console.log('Audio play failed:', err));
        }
        
        // Hide intro and show content with delay
        setTimeout(() => {
            setShowIntro(false);
            setShowContent(true);
        }, 500);
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    // Toggle audio play/pause and update state
    const togglePlayPause = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
            audio.play().then(() => setIsPlaying(true)).catch(err => console.log('Play blocked:', err));
        } else {
            audio.pause();
            setIsPlaying(false);
        }
    };

    // Play audio on first user click anywhere and keep it playing (handles autoplay policy)
    useEffect(() => {
        const unlock = (e) => {
            const audio = audioRef.current;
            if (audio) {
                audio.play().then(() => {
                    // ensure it's looping
                    audio.loop = true;
                    setIsPlaying(true);
                }).catch(() => {
                    // play may be blocked until a direct gesture; clicking is a gesture so this should succeed
                });
            }
            document.removeEventListener('click', unlock);
        };
        document.addEventListener('click', unlock, { once: true });
        return () => document.removeEventListener('click', unlock);
    }, []);

    return (
        <div className="container">
            {/* Persistent audio element (always present so playback continues) */}
            <audio ref={audioRef} src="happy.mp3" loop />

            {/* Intro overlay (shows on top while showIntro === true) */}
            {showIntro && (
                <div className="intro-screen">
                    {/* Lightning effects */}
                    <div className="lightning-container">
                        <div className="lightning lightning-1"></div>
                        <div className="lightning lightning-2"></div>
                        <div className="lightning lightning-3"></div>
                    </div>

                    <div className="intro-content">
                        <h1 className="intro-title">Something Special Awaits...</h1>
                        <button className="start-button" onClick={handleStartClick}>
                            <span className="button-text">Are you ready?</span>
                            <span className="button-subtext">Let's bring the happiness!</span>
                            <div className="button-lightning"></div>
                        </button>
                    </div>
                </div>
            )}
            {/* Confetti Animation */}
            <div className="confetti-container">
                {confetti.map((item) => (
                    <div
                        key={item.id}
                        className="confetti"
                        style={{
                            left: `${item.left}%`,
                            animationDelay: `${item.delay}s`,
                            animationDuration: `${item.duration}s`,
                            transform: `rotate(${item.rotation}deg)`
                        }}
                    />
                ))}
            </div>

            {/* Balloons */}
            <div className="balloons">
                <div className="balloon balloon-1">🎈</div>
                <div className="balloon balloon-2">🎈</div>
                <div className="balloon balloon-3">🎈</div>
                <div className="balloon balloon-4">🎈</div>
                <div className="balloon balloon-5">🎈</div>
            </div>

            {/* Main Content */}
            <div className={`main-content ${showContent ? 'show' : ''}`}>
                {/* Birthday Message */}
                <div className="birthday-header scroll-animate">
                    <h1 className="birthday-title">
                        <span className="letter">H</span>
                        <span className="letter">a</span>
                        <span className="letter">p</span>
                        <span className="letter">p</span>
                        <span className="letter">y</span>
                        <span className="space"> </span>
                        <span className="letter">B</span>
                        <span className="letter">i</span>
                        <span className="letter">r</span>
                        <span className="letter">t</span>
                        <span className="letter">h</span>
                        <span className="letter">d</span>
                        <span className="letter">a</span>
                        <span className="letter">y</span>
                        <span className="letter">!</span>
                    </h1>
                    <h2 className="birthday-name">Harini D</h2>
                    <div className="birthday-date">🎉 October 8, 2025 🎉</div>
                    <div className="cake-emoji">🎂</div>
                </div>

                {/* About Section with Swiper */}
                <section className="about-section scroll-animate">
                    <div className="about-container">
                        <div className="about-left">
                            <h2 className="section-title">About This Amazing Friend 💖</h2>
                            <div className="about-content">
                                <div className="about-item slide-in-left">
                                    <div className="icon">🎨</div>
                                    <div className="about-text">
                                        <h3>Creative Collaborator</h3>
                                        <p>Thank you for contributing to our project — helping design logos, visuals, and colorful assets for the library management system made this special. Wishing you a beautiful birthday filled with laughter and unforgettable memories. Here's to many more creative moments together!</p>
                                    </div>
                                </div>

                                <div className="about-item slide-in-left">
                                    <div className="icon">👥</div>
                                    <div className="about-text">
                                        <h3>A True Friend</h3>
                                        <p>Harini is not just a good friend – she's an incredible person who brings joy and laughter wherever she goes!</p>
                                    </div>
                                </div>
                                
                                <div className="about-item slide-in-left delay-1">
                                    <div className="icon">🚀</div>
                                    <div className="about-text">
                                        <h3>Hackathon</h3>
                                        <p>We've conquered hackathons together, turning ideas into reality with amazing teamwork and dedication!</p>
                                    </div>
                                </div>
                                
                                <div className="about-item slide-in-left delay-2">
                                    <div className="icon">😂</div>
                                    <div className="about-text">
                                        <h3>Laughter & Fun</h3>
                                        <p>From endless jokes to unforgettable moments, every day with Harini is filled with happiness and smiles!</p>
                                    </div>
                                </div>
                                
                                <div className="about-item slide-in-left delay-3">
                                    <div className="icon">🌟</div>
                                    <div className="about-text">
                                        <h3>Simply Wonderful</h3>
                                        <p>Her friendly personality and amazing spirit make every moment special. Here's to celebrating YOU today!</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="about-right">
                            <h2 className="section-title-right">Beautiful Memories 📸</h2>
                            <div className="swiper">
                                <div className="swiper-wrapper">
                                    {images.map((img, index) => (
                                        <div className="swiper-slide" key={index}>
                                            <img
                                                src={img}
                                                alt={`Memory ${index + 1}`}
                                                onClick={() => togglePlayPause()}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="swiper-pagination"></div>
                                <div className="swiper-button-prev"></div>
                                <div className="swiper-button-next"></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Photo Gallery Carousel */}
                <div className="gallery-section scroll-animate">
                    <h2 className="gallery-title">✨ More Amazing Moments ✨</h2>
                    <div className="gallery-container">
                        <div className="audio-status" style={{position:'absolute', top:12, left:12, background:'rgba(0,0,0,0.6)', color:'#fff', padding:'6px 10px', borderRadius:8}}>
                            {isPlaying ? 'Playing 🎵' : 'Paused ⏸️'}
                        </div>
                        <button className="nav-btn prev-btn" onClick={prevImage}>
                            ❮
                        </button>
                        
                        <div className="photo-frame pop-3d">
                            <img 
                                src={images[currentImageIndex]} 
                                alt={`Memory ${currentImageIndex + 1}`}
                                className="gallery-image"
                            />
                            <div className="photo-caption">
                                Memory {currentImageIndex + 1} of {images.length}
                            </div>
                        </div>

                        <button className="nav-btn next-btn" onClick={nextImage}>
                            ❯
                        </button>
                    </div>

                    {/* Thumbnail Preview */}
                    <div className="thumbnails">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                                onClick={() => setCurrentImageIndex(index)}
                            >
                                <img src={img} alt={`Thumb ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Birthday Wishes */}
                <div className="wishes-section scroll-animate">
                    <div className="wish-card flip-in">
                        <div className="stars">⭐ ✨ 🌟 ⭐ ✨</div>
                        <h3 className="wish-heading">Happy 20th Birthday, Harini! 💖</h3>
                        <p className="wish-text">
                            Bright as a friend, you've lit up so many days with laughter and creativity. From hackathons to simple hangouts, every moment with you feels joyful and full of warmth.
                            <br/><br/>
                            🚀 The teamwork — unforgettable. <br/>
                            😂 The jokes and silly moments — priceless. <br/>
                            🌟 Your energy makes everything better.
                            <br/><br/>
                            Today is all about celebrating the wonderful person you are. Wishing you a day packed with smiles, love, and everything that makes you happiest! 🎊
                            <br/><br/>
                            <strong>Cheers to another amazing year, Harini! 🥳</strong>
                        </p>
                        <div className="stars">✨ 🌟 ⭐ ✨ 🌟</div>
                    </div>
                </div>

                {/* Floating Hearts */}
                <div className="hearts-container">
                    <div className="heart">❤️</div>
                    <div className="heart">💖</div>
                    <div className="heart">💕</div>
                    <div className="heart">💗</div>
                    <div className="heart">💝</div>
                </div>

                {/* Footer */}
                <footer className="footer scroll-animate">
                    <p className="footer-text">Made with ❤️ for an amazing friend, Harini D!</p>
                    <p className="footer-subtext">Happy 20th Birthday! 🎂🎉</p>
                </footer>
            </div>
        </div>
    );
}

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
