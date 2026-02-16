import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import TypeWriter from '../../components/TypeWriter/TypeWriter';
import './Hero.css';

export default function Hero() {
    const scrollToProjects = (e) => {
        e.preventDefault();
        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = (e) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="hero">
            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <motion.span
                    className="hero-greeting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    Hello, I'm
                </motion.span>

                <motion.h1
                    className="hero-name"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Diyary Omar <span>Mahmood</span>
                </motion.h1>

                <motion.p
                    className="hero-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    Computer Science Student | Full-Stack Developer | IoT & AI Enthusiast
                </motion.p>

                <motion.div
                    className="hero-typewriter"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <TypeWriter />
                </motion.div>

                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <button className="btn btn-primary" onClick={scrollToProjects}>
                        <FiArrowDown />
                        View Projects
                    </button>
                    <a href="/cv.html" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                        <FiDownload />
                        Download CV
                    </a>

                    <button className="btn btn-outline" onClick={scrollToContact}>
                        <FiMail />
                        Contact Me
                    </button>
                </motion.div>
            </motion.div>

            <motion.div
                className="hero-scroll"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                onClick={scrollToProjects}
            >
                <span>Scroll down</span>
                <FiArrowDown className="hero-scroll-icon" />
            </motion.div>
        </section>
    );
}
