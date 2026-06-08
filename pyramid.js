function pyramid(char, height) {
    if (!Number.isInteger(height) || height <= 0) {
        throw new Error("Height must be a positive integer");
    }

    const unitLength = char.length
    const width = unitLength * (2 * height - 1)
    let result = []

    for (let i = 1; i <= height; i++) {
        const units = char.repeat(2 * i - 1)
        const spaces = " ".repeat(Math.floor((width - units.length) / 2))
        result.push(spaces + units)
    }

    return result.join("\n")
}