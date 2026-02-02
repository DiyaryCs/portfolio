import './LogoLoop.css';
import {
    SiReact, SiPython, SiJavascript, SiFlutter, SiFirebase,
    SiMysql, SiOracle, SiDotnet, SiGit, SiGithub,
    SiFigma, SiAdobepremierepro, SiTailwindcss, SiBootstrap
} from 'react-icons/si';
import { FaJava, FaDatabase } from 'react-icons/fa';
import { TbBrandCSharp } from 'react-icons/tb';

const defaultLogos = [
    { icon: <TbBrandCSharp />, name: 'C#' },
    { icon: <FaJava />, name: 'Java' },
    { icon: <SiPython />, name: 'Python' },
    { icon: <SiJavascript />, name: 'JavaScript' },
    { icon: <SiReact />, name: 'React' },
    { icon: <SiFlutter />, name: 'Flutter' },
    { icon: <SiDotnet />, name: 'ASP.NET' },
    { icon: <SiMysql />, name: 'MySQL' },
    { icon: <SiOracle />, name: 'Oracle' },
    { icon: <FaDatabase />, name: 'SQL Server' },
    { icon: <SiFirebase />, name: 'Firebase' },
    { icon: <SiTailwindcss />, name: 'Tailwind' },
    { icon: <SiBootstrap />, name: 'Bootstrap' },
    { icon: <SiGit />, name: 'Git' },
    { icon: <SiGithub />, name: 'GitHub' },
    { icon: <SiFigma />, name: 'Figma' },
    { icon: <SiAdobepremierepro />, name: 'Premiere' },
];

export default function LogoLoop({ logos = defaultLogos, speed = 30 }) {
    // Duplicate logos for seamless loop
    const duplicatedLogos = [...logos, ...logos];

    return (
        <div className="logo-loop-container" aria-label="Technologies I work with">
            <div
                className="logo-loop-track"
                style={{ animationDuration: `${speed}s` }}
            >
                {duplicatedLogos.map((logo, index) => (
                    <div
                        key={`${logo.name}-${index}`}
                        className="logo-loop-item"
                        title={logo.name}
                    >
                        {logo.icon}
                    </div>
                ))}
            </div>
        </div>
    );
}
