export function randomFloat(min: number, max: number): number {
    const factor = Math.random()
    const range = max - min
    const random = factor * range
    return random + min
}
