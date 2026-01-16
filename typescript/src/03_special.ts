
// strict null checks due to strict mode, we use union types like |
let title : string | undefined = "intro"
title = undefined

// callback types -> return void when function doesnt return anything
function log(msg: string) : void{
    console.log(msg);
}

// never type : use when function never returns anything, execution always stops
function fail(msg: string): never {
    throw new Error(msg)
}

// try to avoid using any