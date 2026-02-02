import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiChevronDown } from 'react-icons/fi';
import './ChromaGrid.css';

function ChromaCard({ project, index }) {
    const [expanded, setExpanded] = useState(false);
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <motion.div
            ref={ref}
            className={`chroma-card ${expanded ? 'expanded' : ''}`}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => setExpanded(!expanded)}
        >
            <div className="chroma-card-glow" />
            <div className="chroma-card-content">
                <div className="chroma-card-header">
                    <div className="chroma-card-icon">
                        {project.icon || <FiCode />}
                    </div>
                    <span className={`chroma-card-status ${project.status === 'Completed' ? 'completed' : 'in-progress'}`}>
                        {project.status}
                    </span>
                </div>

                <h3 className="chroma-card-title">{project.title}</h3>
                <p className="chroma-card-description">{project.description}</p>

                <div className="chroma-card-tech">
                    {project.tech.map((tech, i) => (
                        <span key={i} className="chroma-card-tech-tag">{tech}</span>
                    ))}
                </div>

                {project.details && (
                    <>
                        <div className="chroma-card-expand">
                            <span>{expanded ? 'Show less' : 'Show more'}</span>
                            <FiChevronDown />
                        </div>
                        <div className="chroma-card-details">
                            <div className="chroma-card-details-content">
                                <p>{project.details}</p>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </motion.div>
    );
}

export default function ChromaGrid({ projects }) {
    return (
        <div className="chroma-grid">
            {projects.map((project, index) => (
                <ChromaCard key={project.id || index} project={project} index={index} />
            ))}
        </div>
    );
}
