const lodash = require('lodash');

const names = ['Alice', 'Bob', 'Charlie', 'David'];

const capitalize = lodash.map(names, name => lodash.capitalize(name));

console.log(capitalize);
