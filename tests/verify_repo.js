const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');

const requiredFiles = [
  'phase_01_htmlcssjs/day_01/basic.html',
  'phase_01_htmlcssjs/day_01/2nd.html',
  'phase_01_htmlcssjs/day_01/practice.html',
  'Assignments/Assignment-2/assignment.js',
  'Assignments/Assignment-3/index.html',
  'Assignments/Assignment-3/script.js',
  'Assignments/Assignment-4/index.html',
  'Assignments/Assignment-5/index.html',
  'Assignments/Assignment-6/index.html',
  'Assignments/Assignment-6/script.js',
  'Assignments/NodeAssignment/app.js',
  'Assignments/NodeAssignment/data/student.txt',
  'Assignments/React_Assignment1/App.jsx',
  'Assignments/React_Assignment1/StudentCard.jsx',
  'Assignments/React_Assignment2/App.jsx',
  'Assignments/Portfolio/package.json',
  'Assignments/Portfolio/index.html',
  'Assignments/Portfolio/src/App.jsx',
  'Assignments/Portfolio/src/components/Preloader.jsx',
  'Assignments/Portfolio/src/components/ContactBento.jsx',
  'docs/mern-g06-banner.svg',
  'docs/mern-g06-showcase.svg',
  'README.md'
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert.ok(fs.existsSync(full), `Missing expected file: ${rel}`);
}

const nodeOutput = execFileSync(process.execPath, [path.join(root, 'Assignments/NodeAssignment/app.js')], {
  encoding: 'utf8'
});
assert.ok(nodeOutput.includes('Student Details:'), 'NodeAssignment should print Student Details');
assert.ok(nodeOutput.includes('File Name: student.txt'), 'NodeAssignment should inspect student.txt');

console.log(`Verified ${requiredFiles.length} core files and NodeAssignment execution.`);