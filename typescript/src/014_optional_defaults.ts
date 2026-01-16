

function greetPersonOptional(name?: string): string {
    const upperRes = name ? name?.toUpperCase() : "Guest"
    return `Hello ${upperRes}`
}

function greetPersonDefault(name: string = "Guestss") : string {
    return `Hello ${name.toUpperCase()}`
}

console.log(greetPersonOptional())
console.log(greetPersonDefault())

function connect(host: string, port?: number, secure?: boolean) {
    return `Connect ${host} ${port} ${secure}`
}