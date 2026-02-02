import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import profileImage from '../../assets/profile.jpg';
import './About.css';

export default function About() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const highlights = [
        { value: '4+', label: 'Years CS Experience' },
        { value: '10+', label: 'Years in Tech' },
        { value: '10+', label: 'Projects Built' },
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="about-content"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="about-profile"
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <ProfileCard
                            name="Diyary Omar Mahmood"
                            title="Full-Stack Developer"
                            image={profileImage}
                            bio="Building real-world solutions through software engineering, IoT systems, and AI technologies."
                        />
                    </motion.div>

                    <motion.div
                        className="about-text"
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <h2>
                            About <span>Me</span>
                        </h2>
                        <p>
                            I'm a Stage 4 Computer Science student with over <strong>6 years of hands-on experience</strong> in
                            software development and more than <strong>10 years</strong> immersed in computer technology.
                            My journey isn't defined by what I've studied—it's defined by what I've <strong>built</strong>.
                        </p>
                        <p>
                            From offline and online management systems to interactive mobile applications and IoT-based
                            smart home solutions, I focus on solving <strong>real-world problems</strong> through engineering.
                            Every project I undertake is a complete system—not a tutorial exercise, but a production-ready solution.
                        </p>
                        <p>
                            My expertise spans the full stack: from <strong>C# Windows Forms</strong> and <strong>ASP.NET Core</strong> backends
                            to <strong>React</strong> frontends and <strong>Flutter</strong> mobile apps. I integrate databases,
                            build RESTful APIs, and implement security-conscious architectures—all while keeping the user
                            experience at the center of every decision.
                        </p>

                        <div className="about-highlights">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="about-highlight"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                >
                                    <div className="about-highlight-value">{item.value}</div>
                                    <div className="about-highlight-label">{item.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
