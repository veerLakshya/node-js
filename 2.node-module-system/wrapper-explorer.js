console.log("node module wrapper demo");

console.log("__filename__ in wrapper explorer: ", __filename);
console.log("__dirname__ in wrapper explorer: ", __dirname);


module.exports.greet = function (name){
    console.log(`Hello, ${name}!`);
}

