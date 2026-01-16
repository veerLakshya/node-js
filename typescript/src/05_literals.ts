type Direction = "left" | "right" | "up" | "down";

function move(d: Direction) {
    console.log(d);
}

const d1 = "left"; // TS keeps literal type "left"
move(d1)

let d2 = "left"; // since let can be changed later this is string
// move(d2)

let d3 : Direction = "left";