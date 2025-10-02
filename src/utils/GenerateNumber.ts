
export function generateNumber() {
    console.log('hello')
    return new Array(10)
        .fill(0)
        .map((_, i) => ({
            value: Math.ceil(Math.random() * 6),
            isHeld: false,
            id: i + 1
        }))
}

