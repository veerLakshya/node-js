const path = require("path")

console.log("Directory name:", path.dirname(__filename))

console.log('file name:', path.basename(__filename))

console.log('file extension:', path.extname(__filename))

const joinPath = path.join('/user', 'documents', 'file.txt')
console.log(joinPath);

const resolvePath = path.resolve('user', 'documents', 'file.txt')
console.log(resolvePath);

const normalizePath = path.normalize("/user/.documents/../file.txt")
console.log(normalizePath);