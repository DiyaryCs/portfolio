import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FiCode, FiDatabase, FiLayout, FiServer,
    FiSmartphone, FiShield, FiGitBranch, FiCpu,
    FiPenTool
} from 'react-icons/fi';
import SkillCard from '../../components/SkillCard/SkillCard';
import LogoLoop from '../../components/LogoLoop/LogoLoop';
import './Skills.css';

const skillsData = [
    {
        category: 'Programming Languages',
        icon: <FiCode />,
        skills: [
            'C# (Windows Forms, ASP.NET Core)',
            'Java (JavaFX, Swing)',
            'Python',
            'JavaScript'
        ]
    },
    {
        category: 'Databases',
        icon: <FiDatabase />,
        skills: [
            'Oracle',
            'MySQL',
            'SQL Server',
            'Entity Framework Core'
        ]
    },
    {
        category: 'Frontend Development',
        icon: <FiLayout />,
        skills: [
            'React.js',
            'Tailwind CSS',
            'Bootstrap',
            'State Management',
            'Responsive UI Design'
        ]
    },
    {
        category: 'Backend Development',
        icon: <FiServer />,
        skills: [
            'ASP.NET Core',
            
            'Authentication & Authorization'
        ]
    },
    {
        category: 'Mobile Development',
        icon: <FiSmartphone />,
        skills: [
            'Flutter',
            'Firebase Integration',
            'Cross-platform Apps'
        ]
    },
    {
        category: 'Security Knowledge',
        icon: <FiShield />,
        skills: [
            'CSRF Attacks & Prevention',
            'Authentication Attacks',
            'OSINT Fundamentals'
        ]
    },
    {
        category: 'Version Control',
        icon: <FiGitBranch />,
        skills: [
            'Git',
            'GitHub'
        ]
    },
    {
        category: 'Design Tools',
        icon: <FiPenTool />,
        skills: [
            'Figma',
            'Adobe Premiere'
        ]
    },
    {
        category: 'AI & Prompt Engineering',
        icon: <FiCpu />,
        skills: [
            'Advanced Prompt Design',
            'AI Workflow Optimization',
            'Content & Code Prompting',
            'System Prompts'
        ]
    }
];

export default function Skills() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="skills" className="section skills">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="skills-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <h2>
                        My <span>Skills</span>
                    </h2>
                    <p>
                        Technologies and tools I've used to build real-world systems and applications
                    </p>
                </motion.div>

                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <SkillCard
                            key={skill.category}
                            category={skill.category}
                            icon={skill.icon}
                            skills={skill.skills}
                            index={index}
                        />
                    ))}
                </div>

                <div className="skills-logo-loop">
                    <h3>Technologies I Work With</h3>
                    <LogoLoop />
                </div>
            </div>
        </section>
    );
}
