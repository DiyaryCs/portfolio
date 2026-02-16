import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const contactMethods = [
    {
        icon: <FiMail />,
        label: 'Email',
        value: 'dearyomar67@gmail.com',
        href: 'mailto:dearyomar67@gmail.com',
    },
    {
        icon: <FaWhatsapp />,
        label: 'WhatsApp',
        value: '+964 750 108 6854',
        href: 'https://wa.me/9647501086854',
    },
    {
        icon: <FiPhone />,
        label: 'Phone',
        value: '+964 750 108 6854',
        href: 'tel:+9647501086854',
    },
];

const socialLinks = [
    { icon: <FiGithub />, href: 'https://github.com/Diyary311', label: 'GitHub' },
    { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/diyary-omar-183b44304/', label: 'LinkedIn' },
    { icon: <FaWhatsapp />, href: 'https://wa.me/9647501086854', label: 'WhatsApp' },
];

export default function Contact() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="contact" className="section contact">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="contact-content"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2>
                            Let's Work <span>Together</span>
                        </h2>
                        <p>
                            I'm always open to discussing new projects, creative ideas, or opportunities
                            to be part of your vision. Feel free to reach out through any of the channels below.
                        </p>

                        <div className="contact-methods">
                            {contactMethods.map((method, index) => (
                                <motion.a
                                    key={index}
                                    href={method.href}
                                    className="contact-method"
                                    target={method.href.startsWith('http') ? '_blank' : undefined}
                                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                >
                                    <div className="contact-method-icon">
                                        {method.icon}
                                    </div>
                                    <div className="contact-method-content">
                                        <div className="contact-method-label">{method.label}</div>
                                        <div className="contact-method-value">{method.value}</div>
                                    </div>
                                    <FiArrowRight className="contact-method-arrow" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-card"
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <div className="contact-card-content">
                            <h3>Connect With Me</h3>
                            <p>Follow me on social media and let's build something amazing together.</p>
                            <div className="contact-card-socials">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        className="contact-social"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
