export function pickRandom<T>(items: T[]): T {
    const itemsCount = items.length
    const factor = Math.random()
    const index = Math.floor(factor * itemsCount)
    return items[index]
}
