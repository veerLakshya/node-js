let username : string = "lakshya";
let age : number = 21;
let isLoggedIn : boolean = false;

const big: bigint = 2n ** 63n -1n;

// const mixed = big + age; // cant mix bigint and number

const TOKEN : unique symbol = Symbol("token");

function yearsToDay(years: number) : number {
    return years * 356;
}

console.log(username.toLowerCase())
console.log(yearsToDay(2))