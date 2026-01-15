const firstModule = require('./first-module');
// import {add, subtract, multiply, divide } from './first-module.js';

const { add, subtract, multiply, divide } = firstModule;

const a = 10;
const b = 0;

console.log(`Addition: ${add(a, b)}`);
console.log(`Subtraction: ${subtract(a, b)}`);
console.log(`Multiplication: ${multiply(a, b)}`);
try{

    console.log(`Division: ${divide(a, b)}`);
} catch (error) {
    console.error(error.message);
}

// module Wrapper
(
function (exports, require, module, __filename, __dirname) {
    // our module code goes here
}
)