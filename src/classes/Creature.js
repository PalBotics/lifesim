// Creature class for evolution simulation
export default class Creature {
  constructor({ x, y, traits }) {
    this.x = x;
    this.y = y;
    this.energy = 100;
    this.state = 'leaving'; // leaving, foraging, returning, home
    this.traits = { ...traits };
    this.color = 'yellow';
    this.foodCollected = 0;
  }

  // Energy decay per frame
  decayEnergy() {
    const { size, speed } = this.traits;
    const cost = Math.pow(size, 2) * Math.pow(speed, 1.5);
    this.energy -= cost;
    if (this.energy < 0) this.energy = 0;
  }

  // Gain energy from food
  eatFood() {
    this.foodCollected += 1;
    this.energy += 20 * this.traits.efficiency;
  }

  // Move toward a target
  moveToward(targetX, targetY) {
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 0) {
      const step = this.traits.speed;
      this.x += (dx / dist) * step;
      this.y += (dy / dist) * step;
    }
  }

  // Sense food within radius
  senseFood(foodList) {
    const radius = 40 * this.traits.sense;
    return foodList.filter(f => {
      const dx = f.x - this.x;
      const dy = f.y - this.y;
      return dx * dx + dy * dy <= radius * radius;
    });
  }

  // State machine update (simplified)
  updateState(phase) {
    switch (phase) {
      case 'morning':
        this.state = 'leaving';
        this.color = 'yellow';
        break;
      case 'foraging':
        this.state = 'foraging';
        this.color = 'orange';
        break;
      case 'returning':
        this.state = 'returning';
        this.color = 'blue';
        break;
      case 'home':
        this.state = 'home';
        this.color = 'green';
        break;
      default:
        break;
    }
  }
}