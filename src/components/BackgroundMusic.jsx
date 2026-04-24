import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * BackgroundMusic Component
 * Highly robust audio player with manual and automatic play triggers
 */
const BackgroundMusic = ({ shouldPlay = false }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [showTooltip, setShowTooltip] = useState(true);
    const audioRef = useRef(null);

    // Synchronize React state with the actual audio element state
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const handlePlay = () => {
            console.log("Audio started playing");
            setIsPlaying(true);
        };
        const handlePause = () => {
            console.log("Audio paused");
            setIsPlaying(false);
        };
        const handleError = (e) => {
            console.error("Audio Load Error:", e);
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('error', handleError);

        return () => {
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('error', handleError);
        };
    }, []);

    // Effect to trigger play when opened
    useEffect(() => {
        if (shouldPlay && audioRef.current) {
            console.log("Attempting to play because shouldPlay is true");
            audioRef.current.play().catch(err => {
                console.warn("Autoplay blocked. User must click the speaker icon.", err);
            });
        }
    }, [shouldPlay]);

    const toggleMusic = () => {
        console.log("Toggle button clicked");
        if (!audioRef.current) return;

        if (audioRef.current.paused) {
            audioRef.current.play().catch(err => {
                console.error("Playback failed on click:", err);
            });
        } else {
            audioRef.current.pause();
        }
    };

    // Hide tooltip after 5 seconds
    useEffect(() => {
        const timer = setTimeout(() => setShowTooltip(false), 5000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-[9999] pointer-events-auto">
            {/* Audio Element - Soft light background music (SoundHelix Song 8) */}
            <audio
                ref={audioRef}
                loop
                preload="auto"
            >
                <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>

            {/* Music Control Button */}
            <motion.button
                variant="unstyled"
                onClick={toggleMusic}
                className="w-14 h-14 rounded-full bg-gold-600 shadow-2xl flex items-center justify-center text-white cursor-pointer border-2 border-white/80 hover:bg-gold-500 hover:shadow-glow transition-all duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={isPlaying ? 'Mute' : 'Play'}
                title={isPlaying ? 'Mute' : 'Play'}
            >
                {isPlaying ? (
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                ) : (
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                    </svg>
                )}
            </motion.button>

            {/* Tooltip */}
            <AnimatePresence>
                {showTooltip && (
                    <motion.div
                        className="absolute bottom-20 right-0 z-[10000] bg-gray-900/90 backdrop-blur-md text-white text-xs sm:text-sm px-4 py-2 rounded-xl shadow-2xl whitespace-nowrap border border-white/10"
                        initial={{ opacity: 0, scale: 0.8, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    >
                        {!!isPlaying ? '🎵 Playing soft music' : '🎵 Tap to play music'}
                        <div className="absolute -bottom-1 right-6 transform rotate-45 w-2 h-2 bg-gray-900/90 border-r border-b border-white/10" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BackgroundMusic;
