import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './SkillCard.css';

export default function SkillCard({ category, icon, skills, index = 0 }) {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <motion.div
            ref={ref}
            className="skill-card"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: index * 0.1 }}
        >
            <div className="skill-card-header">
                <div className="skill-card-icon">
                    {icon}
                </div>
                <h3 className="skill-card-title">{category}</h3>
            </div>
            <div className="skill-card-items">
                {skills.map((skill, i) => (
                    <span key={i} className="skill-card-item">
                        {skill.icon && skill.icon}
                        {skill.name || skill}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}
