import { useState, useEffect } from 'react';

const useSimulationState = () => {
    const [currentDay, setCurrentDay] = useState(0);
    const [organisms, setOrganisms] = useState([]);
    const [foodItems, setFoodItems] = useState([]);
    
    const updateSimulation = () => {
        // Logic to update organisms and food items based on the simulation rules
    };

    const nextDay = () => {
        setCurrentDay(prevDay => prevDay + 1);
        updateSimulation();
    };

    useEffect(() => {
        // Initialize simulation state
        // Logic to spawn initial organisms and food items
    }, []);

    return {
        currentDay,
        organisms,
        foodItems,
        nextDay,
        setOrganisms,
        setFoodItems,
    };
};

export default useSimulationState;