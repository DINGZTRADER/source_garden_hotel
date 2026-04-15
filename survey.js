const fs = require('fs');
const content = fs.readFileSync('src/App.js', 'utf8');

const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.match(/^const [A-Z][a-zA-Z]* = /)) {
    console.log(`Line ${i + 1}: ${line.trim()}`);
  }
  if (line.match(/^function [A-Z][a-zA-Z]*\(/)) {
    console.log(`Line ${i + 1}: ${line.trim()}`);
  }
  if (line.match(/const [A-Z][a-zA-Z]* = \(\{/)) {
    // console.log(`Line ${i + 1}: ${line.trim()}`);
  }
});
