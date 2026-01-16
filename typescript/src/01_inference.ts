// goal -> understand when to let Typescript infer types
// ts -> js very well
// when ts will write the types and when we are going to type


let count : number = 0;
const site : string = "Lakshya's Blog"; // ts sees the exact literal value
const scores = [21, 23 ,41];


// over anotation isnt bad, just noisy
// anotate only when type isnt obvious

function add (a: number, b : number) : number{
    return a + b;
}

console.log(add(2,5));

let maybe : string | number;

maybe = Math.random() > 1 ? "hello" : 42;
