import { useState, useEffect, useCallback } from 'react';
import './TypeWriter.css';

const defaultTexts = [
    'Full-Stack Developer',
    // 'IoT System Builder',
    // 'Smart House Developer',
    'AI & Computer Vision Enthusiast',
    'Security-Aware',
    'Prompt Engineer'
];

export default function TypeWriter({ texts = defaultTexts, speed = 100, deleteSpeed = 50, pauseDuration = 2000 }) {
    const [displayText, setDisplayText] = useState('');
    const [textIndex, setTextIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    const currentText = texts[textIndex];

    const type = useCallback(() => {
        if (isPaused) return;

        if (!isDeleting) {
            // Typing
            if (displayText.length < currentText.length) {
                setDisplayText(currentText.slice(0, displayText.length + 1));
            } else {
                // Finished typing, pause then start deleting
                setIsPaused(true);
                setTimeout(() => {
                    setIsPaused(false);
                    setIsDeleting(true);
                }, pauseDuration);
            }
        } else {
            // Deleting
            if (displayText.length > 0) {
                setDisplayText(displayText.slice(0, -1));
            } else {
                // Finished deleting, move to next text
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % texts.length);
            }
        }
    }, [displayText, isDeleting, isPaused, currentText, texts.length, pauseDuration]);

    useEffect(() => {
        const timeout = setTimeout(type, isDeleting ? deleteSpeed : speed);
        return () => clearTimeout(timeout);
    }, [type, isDeleting, speed, deleteSpeed]);

    return (
        <span className="typewriter">
            <span className="typewriter-text">{displayText}</span>
            <span className="typewriter-cursor" />
        </span>
    );
}
