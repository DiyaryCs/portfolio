import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './ProfileCard.css';

export default function ProfileCard({
    name = 'Diyary Omar Mahmood',
    title = 'Full-Stack Developer',
    image,
    bio,
    socials = []
}) {
    const defaultSocials = [
        { icon: <FiGithub size={18} />, href: 'https://github.com/', label: 'GitHub' },
        { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
        { icon: <FiMail size={18} />, href: 'mailto:contact@example.com', label: 'Email' },
        { icon: <FaWhatsapp size={18} />, href: 'https://wa.me/9647501086854', label: 'WhatsApp' },
    ];

    const socialLinks = socials.length > 0 ? socials : defaultSocials;

    return (
        <div className="profile-card">
            <div className="profile-card-glow" />
            <div className="profile-card-content">
                <div className="profile-card-image-container">
                    <div className="profile-card-image-ring" />
                    <img
                        src={image}
                        alt={name}
                        className="profile-card-image"
                    />
                </div>
                <h3 className="profile-card-name">{name}</h3>
                <p className="profile-card-title">{title}</p>
                {bio && <p className="profile-card-bio">{bio}</p>}
                <div className="profile-card-socials">
                    {socialLinks.map((social, index) => (
                        <a
                            key={index}
                            href={social.href}
                            className="profile-card-social"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
