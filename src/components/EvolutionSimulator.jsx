import React, { useEffect, useRef, useState } from 'react';
import useSimulationState from '../hooks/useSimulationState';
import Creature from '../classes/Creature';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const HOME_ZONE_THICKNESS = 40;

const PHASES = ['morning', 'foraging', 'returning', 'home'];
const DAY_LENGTH = 600; // frames
const FOOD_COUNT = 10;

function getRandomFoodItems() {
    const items = [];
    for (let i = 0; i < FOOD_COUNT; i++) {
        items.push({
            x: HOME_ZONE_THICKNESS + Math.random() * (CANVAS_WIDTH - 2 * HOME_ZONE_THICKNESS),
            y: HOME_ZONE_THICKNESS + Math.random() * (CANVAS_HEIGHT - 2 * HOME_ZONE_THICKNESS),
            collected: false,
        });
    }
    return items;
}

const EvolutionSimulator = () => {
    const canvasRef = useRef(null);
    const [phase, setPhase] = useState('morning');
    const {
        organisms,
        currentDay,
        updateSimulation,
        resetSimulation,
    } = useSimulationState();

    // Placeholder for single organism debug mode
    const [creature, setCreature] = useState({
        x: Math.random() * CANVAS_WIDTH,
        y: Math.random() * HOME_ZONE_THICKNESS,
        color: 'yellow',
        energy: 100,
        state: 'leaving',
        traits: {
            size: 1.0,
            speed: 1.0,
            efficiency: 1.0,
            sense: 1.0,
        },
    });
    const [frame, setFrame] = useState(0);
    const [foodItems, setFoodItems] = useState(getRandomFoodItems());

    useEffect(() => {
        const interval = setInterval(() => {
            setFrame(f => f + 1);
        }, 1000 / 60); // 60fps
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        // Phase logic
        if (frame % DAY_LENGTH === 0) {
            setPhase(PHASES[0]);
            setFoodItems(getRandomFoodItems());
            setCreature({
                ...creature,
                x: Math.random() * CANVAS_WIDTH,
                y: Math.random() * HOME_ZONE_THICKNESS,
                energy: 100,
                state: 'leaving',
                color: 'yellow',
            });
        } else if (frame % DAY_LENGTH === 150) {
            setPhase(PHASES[1]);
        } else if (frame % DAY_LENGTH === 450) {
            setPhase(PHASES[2]);
        } else if (frame % DAY_LENGTH === 550) {
            setPhase(PHASES[3]);
        }
    }, [frame]);

    useEffect(() => {
        // Movement and energy logic (foraging phase only)
        if (phase === 'foraging') {
            // Find nearest food
            const availableFood = foodItems.filter(f => !f.collected);
            if (availableFood.length > 0) {
                const nearest = availableFood.reduce((a, b) => {
                    const da = Math.hypot(a.x - creature.x, a.y - creature.y);
                    const db = Math.hypot(b.x - creature.x, b.y - creature.y);
                    return da < db ? a : b;
                });
                // Move toward food
                const dx = nearest.x - creature.x;
                const dy = nearest.y - creature.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 10 * creature.traits.size) {
                    // Collect food
                    setFoodItems(foodItems.map(f => f === nearest ? { ...f, collected: true } : f));
                    setCreature({
                        ...creature,
                        energy: creature.energy + 20 * creature.traits.efficiency,
                    });
                } else {
                    setCreature({
                        ...creature,
                        x: creature.x + (dx / dist) * creature.traits.speed,
                        y: creature.y + (dy / dist) * creature.traits.speed,
                        energy: creature.energy - Math.pow(creature.traits.size, 2) * Math.pow(creature.traits.speed, 1.5),
                    });
                }
            }
        }
    }, [frame, phase, foodItems, creature]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        // Draw home zones
        ctx.fillStyle = 'rgba(0, 0, 255, 0.2)';
        ctx.fillRect(0, 0, CANVAS_WIDTH, HOME_ZONE_THICKNESS);
        ctx.fillRect(0, CANVAS_HEIGHT - HOME_ZONE_THICKNESS, CANVAS_WIDTH, HOME_ZONE_THICKNESS);
        ctx.fillRect(0, 0, HOME_ZONE_THICKNESS, CANVAS_HEIGHT);
        ctx.fillRect(CANVAS_WIDTH - HOME_ZONE_THICKNESS, 0, HOME_ZONE_THICKNESS, CANVAS_HEIGHT);
        // Draw food
        foodItems.forEach(f => {
            if (!f.collected) {
                ctx.beginPath();
                ctx.arc(f.x, f.y, 6, 0, 2 * Math.PI);
                ctx.fillStyle = 'green';
                ctx.fill();
            }
        });
        // Draw organism
        ctx.beginPath();
        ctx.arc(creature.x, creature.y, 10 * creature.traits.size, 0, 2 * Math.PI);
        ctx.fillStyle = creature.color;
        ctx.fill();
        // Draw energy bar
        ctx.fillStyle = 'green';
        ctx.fillRect(creature.x - 10, creature.y - 20, 20 * (creature.energy / 100), 4);
    }, [creature, phase, foodItems]);

    return (
        <div>
            <h1>Evolution Simulator - Day {currentDay}</h1>
            <canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} style={{ border: '1px solid #333' }} />
            <div style={{ marginTop: 10 }}>
                <strong>Phase:</strong> {phase} <br />
                <strong>Creature State:</strong> {creature.state} <br />
                <strong>Energy:</strong> {creature.energy.toFixed(1)} <br />
                <strong>Traits:</strong> Size: {creature.traits.size}, Speed: {creature.traits.speed}, Efficiency: {creature.traits.efficiency}, Sense: {creature.traits.sense}
            </div>
            <button onClick={resetSimulation}>Reset Simulation</button>
        </div>
    );
};

export default EvolutionSimulator;