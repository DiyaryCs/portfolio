import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBox, FiShoppingCart, FiFileText, FiTruck, FiGlobe, FiCoffee, FiHome, FiEye } from 'react-icons/fi';
import ChromaGrid from '../../components/ChromaGrid/ChromaGrid';
import './Projects.css';

const projectsData = [
    {
        id: 1,
        title: 'Koga',
        description: 'Offline warehouse management system for complete inventory control and business operations.',
        tech: ['C#', 'Windows Forms', 'SQL Server'],
        status: 'Completed',
        icon: <FiBox />,
        details: 'A comprehensive offline warehouse management solution built with C# Windows Forms and SQL Server. Features inventory tracking, stock management, reporting, and full business operations support for warehouse environments.'
    },
    {
        id: 2,
        title: 'Ara Store',
        description: 'Offline DBMS for warehouse management and accounting with advanced reporting capabilities.',
        tech: ['C#', 'Windows Forms', 'SQL Server'],
        status: 'Completed',
        icon: <FiShoppingCart />,
        details: 'A complete database management system for warehouse operations including accounting features, financial tracking, inventory management, and comprehensive reporting tools for business analytics.'
    },
    {
        id: 3,
        title: 'Sonya Parawga',
        description: 'Offline management and accounting system tailored for stationery business operations.',
        tech: ['C#', 'Windows Forms', 'SQL Server'],
        status: 'Completed',
        icon: <FiFileText />,
        details: 'Specialized management system for stationery businesses with inventory tracking, sales management, accounting features, and business reporting tailored to the specific needs of stationery retail operations.'
    },
    {
        id: 4,
        title: 'Car Plate Converter',
        description: 'Interactive system to convert old Iraqi car plates to the new format with validation.',
        tech: ['C#', 'Windows Forms', 'SQL Server'],
        status: 'Completed',
        icon: <FiTruck />,
        details: 'An interactive utility application that converts old-format Iraqi car registration plates to the new standardized format. Includes validation, formatting rules, and data persistence for tracking conversions.'
    },
    {
        id: 5,
        title: 'InKurdistan',
        description: 'Web-based travel guide providing historical information, places, restaurants, and hotels in Kurdistan.',
        tech: ['React', 'JavaScript', 'REST API'],
        status: 'Completed',
        icon: <FiGlobe />,
        details: 'An interactive web application serving as a comprehensive travel guide for Kurdistan. Features historical information, tourist attractions, restaurant recommendations, hotel listings, and an engaging user experience for travelers.'
    },
    {
        id: 6,
        title: 'Online Menu System',
        description: 'Web application for restaurants, cafes, and fast food businesses to display menus and manage operations.',
        tech: ['React', 'ASP.NET Core', 'SQL Server'],
        status: 'Under Development',
        icon: <FiCoffee />,
        details: 'A modern web platform enabling restaurant owners to create digital menus, manage items, track orders, and streamline their business operations. Features QR code integration for contactless menu access.'
    },
    {
        id: 7,
        title: 'Smart House System',
        description: 'Mobile application for controlling a smart house IoT system with real-time monitoring and alerts.',
        tech: ['Flutter', 'Firebase', 'Arduino', 'IoT'],
        status: 'Under Development',
        icon: <FiHome />,
        details: 'A comprehensive IoT smart home solution with a Flutter mobile app controlling home sections, monitoring sensors, and providing real-time alerts for gas leaks and fire detection. Full integration with Arduino-based hardware.'
    },
    {
        id: 8,
        title: 'OpenCV Motion Tracking',
        description: 'Real-time motion detection system with video recording and GUI-based interface.',
        tech: ['Python', 'OpenCV', 'Computer Vision'],
        status: 'Completed',
        icon: <FiEye />,
        details: 'A computer vision application using OpenCV for real-time motion detection and tracking. Features live video feed analysis, automatic recording when motion is detected, and a user-friendly graphical interface for monitoring and configuration.'
    }
];

export default function Projects() {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section id="projects" className="section projects">
            <div className="container">
                <motion.div
                    ref={ref}
                    className="projects-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <h2>
                        My <span>Projects</span>
                    </h2>
                    <p>
                        Real-world systems and applications I've designed and built from the ground up
                    </p>
                </motion.div>

                <ChromaGrid projects={projectsData} />
            </div>
        </section>
    );
}
