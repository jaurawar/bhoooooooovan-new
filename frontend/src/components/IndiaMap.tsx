'use client';
import { useState } from 'react';
import styles from './IndiaMap.module.css';

const states = [
    'Jammu & Kashmir', 'Himachal Pradesh', 'Punjab', 'Uttarakhand', 'Haryana',
    'Rajasthan', 'Uttar Pradesh', 'Bihar', 'Gujarat', 'Madhya Pradesh',
    'Maharashtra', 'Karnataka', 'Kerala', 'Tamil Nadu', 'Andhra Pradesh',
    'Odisha', 'West Bengal', 'Assam', 'Arunachal Pradesh', 'Nagaland',
    'Manipur', 'Mizoram', 'Tripura', 'Meghalaya', 'Sikkim', 'Goa',
    'Telangana', 'Chhattisgarh', 'Jharkhand'
];

export default function IndiaMap() {
    const [hoveredState, setHoveredState] = useState<string | null>(null);

    // Note: In production, this would be a high-fidelity SVG path map.
    // For MVP/Demo, we use a grid representation or simplified SVG.
    // We will simulate the interaction.

    return (
        <div className={styles.mapContainer}>
            <h2 className={styles.title}>Explore by Region</h2>
            <p className={styles.subtitle}>Click on a state to discover local artisans</p>

            <div className={styles.mapGrid}>
                {states.map((state) => (
                    <a
                        href={`/state/${state.toLowerCase().replace(/ /g, '-')}`}
                        key={state}
                        className={styles.stateItem}
                        onMouseEnter={() => setHoveredState(state)}
                        onMouseLeave={() => setHoveredState(null)}
                    >
                        <div className={styles.stateShape}>
                            {/* Placeholder for SVG path */}
                        </div>
                        <span className={styles.stateName}>{state}</span>
                    </a>
                ))}
            </div>

            {hoveredState && (
                <div className={styles.tooltip}>
                    Discover products from <span className={styles.highlight}>{hoveredState}</span>
                </div>
            )}
        </div>
    );
}
