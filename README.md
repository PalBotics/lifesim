# LifeSim Evolution Simulation

## Overview
LifeSim is a browser-based evolution simulation game that demonstrates the principles of natural selection through daily survival cycles. Players will observe and interact with organisms that possess various genetic traits, competing for limited resources in a structured environment.

## Features
- **Real-time Simulation**: Experience the dynamics of evolution as organisms forage for food, survive, and reproduce.
- **Genetic Traits**: Each organism has unique traits such as size, speed, efficiency, and sense, which affect their survival and reproduction.
- **Daily Survival Cycles**: The simulation operates on a daily cycle, including phases for spawning, foraging, and returning to home zones.
- **Debugging Tools**: A debug panel provides real-time statistics and genetic tracking for in-depth analysis.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/LifeSim.git
   ```
2. Navigate to the project directory:
   ```
   cd LifeSim
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
This will launch the application in your default web browser.

### Running Tests
To execute the test suite, use:
```
npm test
```

## Project Structure
- `src/components`: Contains React components for the simulation.
- `src/classes`: Includes the Creature class representing individual organisms.
- `src/hooks`: Custom hooks for managing simulation state.
- `src/utils`: Utility functions for genetic algorithms.
- `public`: Static files, including the main HTML file.
- `.github/workflows`: GitHub Actions configuration for CI/CD.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
Inspired by natural selection simulations and educational methodologies in evolutionary biology.