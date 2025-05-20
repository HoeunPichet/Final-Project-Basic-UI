"use client"

import React, { useEffect, useRef } from 'react';

declare global {
    interface Window {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        particlesJS: any;
    }
}

const ParticlesComponent: React.FC = () => {
    const particlesContainer = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Only run on client-side
        if (typeof window !== 'undefined') {
            // Import particles.js dynamically
            const loadParticles = async () => {
                try {
                    // Load particles.js script
                    await import('particles.js');

                    // Configure particles
                    window.particlesJS('particles-js', {
                        "particles": {
                            "number": {
                                "value": 40, // Fewer nodes for a cleaner look
                                "density": {
                                    "enable": true,
                                    "value_area": 200
                                }
                            },
                            "color": {
                                "value": "#B50000" // Light red/pink color like in the image
                            },
                            "shape": {
                                "type": "circle",
                                "stroke": {
                                    "width": 0,
                                    "color": "#000000"
                                },
                            },
                            "opacity": {
                                "value": 0.9,
                                "random": false,
                            },
                            "size": {
                                "value": 5, // Slightly larger nodes
                                "random": true,
                                "anim": {
                                    "enable": false,
                                }
                            },
                            "line_linked": {
                                "enable": true,
                                "distance": 100, // Allow longer connections
                                "color": "#B50000", // Very light gray connections
                                "opacity": 0.8, // Subtle connections
                                "width": 1
                            },
                            "move": {
                                "enable": true,
                                "speed": 1, // Very slow movement for subtlety
                                "direction": "none",
                                "random": true,
                                "straight": false,
                                "out_mode": "out",
                                "bounce": false,
                            }
                        },
                        "interactivity": {
                            "detect_on": "canvas",
                            "events": {
                                "onhover": {
                                    "enable": true,
                                    "mode": "grab" // Show connections on hover
                                },
                                "onclick": {
                                    "enable": true,
                                    "mode": "push" // Add a new node on click
                                },
                                "resize": true
                            },
                            "modes": {
                                "grab": {
                                    "distance": 200,
                                    "line_linked": {
                                        "opacity": 0.7
                                    }
                                },
                                "push": {
                                    "particles_nb": 1
                                }
                            }
                        },
                        "retina_detect": true
                    });
                } catch (error) {
                    console.error("Failed to load particles.js:", error);
                }
            };

            loadParticles();
        }

        // Cleanup function
        return () => {
            // particles.js doesn't have a built-in cleanup method
            if (particlesContainer.current) {
                // Just clear the HTML content if needed
                // particlesContainer.current.innerHTML = '';
            }
        };
    }, []);

    return (
        <div
            id="particles-js"
            ref={particlesContainer}
            className="absolute w-full h-full z-0"
        />
    );
};

export default ParticlesComponent;
