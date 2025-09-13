// src/utils/geneticAlgorithms.js

export const mutateTrait = (trait) => {
    const mutationRate = 0.1;
    const mutationAmount = trait * mutationRate;
    const newTrait = trait + (Math.random() * mutationAmount * 2 - mutationAmount);
    return Math.min(Math.max(newTrait, 0.1), 2.0); // Ensure trait is within bounds
};

export const inheritTraits = (parent1, parent2) => {
    return {
        size: mutateTrait((parent1.size + parent2.size) / 2),
        speed: mutateTrait((parent1.speed + parent2.speed) / 2),
        efficiency: mutateTrait((parent1.efficiency + parent2.efficiency) / 2),
        sense: mutateTrait((parent1.sense + parent2.sense) / 2),
    };
};