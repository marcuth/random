export function randomInteger(min: number, max: number): number {
    const factor = Math.random()
    const range = max - min + 1
    const random = Math.floor(factor * range)
    return random + min
}
