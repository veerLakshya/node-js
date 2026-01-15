const fs = require('fs');
const path = require('path');

const dataFolder = path.join(__dirname, 'data');

// create data folder if it doesn't exist
if (!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder);
}

const filePath = path.join(dataFolder, 'example.txt');
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, 'Hello, this is a sample text file.');
}

const readContentFromFile = fs.readFileSync(filePath, 'utf-8');
console.log('File Content:', readContentFromFile);

fs.appendFileSync(filePath, '\nThis line is appended to the file.');

const updatedContent = fs.readFileSync(filePath, 'utf-8');
console.log('Updated File Content:', updatedContent);
