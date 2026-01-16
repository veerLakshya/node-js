

function f1(a: number, b: number) : number{
    return a + b
}

const num12 = [1,2,3]
const double = num12.map((n : number) => n * 2)
console.log(double)

const times2 = (n : number) => n * 2    // always prefer to give annotations

type Point = {x: number; y: number}

function distanceFromOrigin(p: Point) : number {
    return Math.hypot(p.x, p.y)
}

console.log(distanceFromOrigin({x: 3, y:2}));