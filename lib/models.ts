export function force(left: number, right: number) {
  return { magnitude: Math.abs(right - left), direction: Math.sign(right - left) };
}
export function pressure(normalForce: number, area: number) {
  return normalForce / area;
}
export function density(mass: number, volume: number) {
  const value = mass / volume;
  const size = Math.cbrt(volume) * 9.4;
  // Screen coordinates for the bottom, midpoint and surface of the tank.
  const top = value > 1 ? 149 - size : value === 1 ? 105 - size / 2 : 63 - (1 - value) * size;
  return { value, size, top };
}
