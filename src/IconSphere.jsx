import React, { useEffect, useRef, useMemo } from 'react';
import './IconSphere.css';

const ICONS = [
    { icon: 'fab fa-html5', label: 'HTML5' },
    { icon: 'fab fa-css3-alt', label: 'CSS3' },
    { icon: 'fab fa-js', label: 'JavaScript' },
    { icon: 'fab fa-react', label: 'React' },
    { icon: 'fab fa-node', label: 'Node.js' },
    { icon: 'fas fa-server', label: 'Express' },
    { icon: 'fab fa-aws', label: 'AWS' },
    { icon: 'fab fa-git-alt', label: 'Git' },
    { icon: 'fab fa-linux', label: 'Linux' },
    { icon: 'fas fa-dharmachakra', label: 'Kubernetes' },
    { icon: 'fas fa-database', label: 'MongoDB' },
    { icon: 'fab fa-jenkins', label: 'Jenkins' },
    { icon: 'fas fa-plug', label: 'API' },
    { icon: 'fas fa-code', label: 'VS Code' },
    { icon: 'fas fa-bolt', label: 'Vite' },
    { icon: 'fas fa-caret-up', label: 'Vercel' },
    { icon: 'fas fa-fire', label: 'Firebase' },
    { icon: 'fab fa-docker', label: 'Docker' },
    { icon: 'fab fa-npm', label: 'NPM' },
    { icon: 'fab fa-github', label: 'GitHub' }
];

const IconSphere = () => {
    const containerRef = useRef(null);
    const requestRef = useRef();
    const itemRefs = useRef([]);

    // Configuration
    const radius = 180;
    const baseSpeed = 0.2;

    // Calculate initial sphere positions one time
    const initialTags = useMemo(() => {
        const count = ICONS.length;
        return ICONS.map((item, i) => {
            const phi = Math.acos(-1 + (2 * i + 1) / count);
            const theta = Math.sqrt(count * Math.PI) * phi;
            return {
                ...item,
                x: radius * Math.cos(theta) * Math.sin(phi),
                y: radius * Math.sin(theta) * Math.sin(phi),
                z: radius * Math.cos(phi)
            };
        });
    }, []);

    useEffect(() => {
        let mouseX = 0;
        let mouseY = 0;
        let sphereX = 0;
        let sphereY = 0;

        const handleMouseMove = (e) => {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
                const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
                const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
                mouseX = x;
                mouseY = y;
            }
        };

        const animate = () => {
            // Calculate rotation speed
            const targetSpeedX = mouseY * 0.5;
            const targetSpeedY = mouseX * 0.5;

            // Apply rotation with damping/smoothing
            sphereX += (targetSpeedX || -0.1) * 0.05;
            sphereY += (targetSpeedY || 0.2) * 0.05;

            // Pre-calculate sin/cos for performance
            const cx = Math.cos(sphereX);
            const sx = Math.sin(sphereX);
            const cy = Math.cos(sphereY);
            const sy = Math.sin(sphereY);

            // Directly update DOM elements
            initialTags.forEach((tag, i) => {
                const el = itemRefs.current[i];
                if (!el) return;

                // Rotation Math
                // Rotate around X
                const y1 = tag.y * cx - tag.z * sx;
                const z1 = tag.y * sx + tag.z * cx;

                // Rotate around Y
                const x2 = tag.x * cy + z1 * sy;
                const z2 = -tag.x * sy + z1 * cy;

                // Projection
                const scale = (z2 + radius * 2) / (radius * 1.5);
                const opacity = Math.max(0.1, (z2 + radius) / (2 * radius));

                // Construct transform string
                // Using translate3d enabling GPU acceleration
                el.style.transform = `translate3d(${x2.toFixed(2)}px, ${y1.toFixed(2)}px, ${z2.toFixed(2)}px) scale(${scale.toFixed(2)})`;
                el.style.opacity = opacity.toFixed(2);
                el.style.zIndex = Math.floor(scale * 100);
            });

            requestRef.current = requestAnimationFrame(animate);
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove);
        }
        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (container) container.removeEventListener('mousemove', handleMouseMove);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [initialTags]);

    return (
        <div className="icon-sphere-container" ref={containerRef} aria-hidden="true">
            <div className="sphere-wrapper">
                {initialTags.map((tag, i) => (
                    <div
                        key={i}
                        className="sphere-tag"
                        ref={el => itemRefs.current[i] = el}
                    >
                        <i className={tag.icon}></i>
                        <span>{tag.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default IconSphere;
