#!/usr/bin/env node
// Usage on your server:
//   node scripts/new-lab.mjs NCP-AIN "Lab 10: Spectrum-X RoCE Congestion Telemetry"
import fs from 'fs';
import path from 'path';

const [, , trackArg, titleArg] = process.argv;
const fileMap = {
  'NCA-AIIO': 'src/data/labs/nca-aiio.js',
  'NCP-AII': 'src/data/labs/ncp-aii.js',
  'NCP-AIN': 'src/data/labs/ncp-ain.js',
};

if (!trackArg || !fileMap[trackArg] || !titleArg) {
  console.log('Usage: node scripts/new-lab.mjs <NCA-AIIO|NCP-AII|NCP-AIN> "Lab Title"');
  process.exit(1);
}

const targetPath = path.resolve(fileMap[trackArg]);
const content = fs.readFileSync(targetPath, 'utf8');
const id = `${trackArg.toLowerCase()}-${Date.now().toString().slice(-4)}`;

const entry = `  {
    id: '${id}',
    track: '${trackArg}',
    title: '${titleArg.replace(/'/g, "\\'")}',
    artifactUrl: null,
    objective: 'Describe your hands-on validation objective here.',
    steps: [
      'Step 1: Describe configuration or bring-up command.',
      'Step 2: Describe verification check.',
    ],
    code: \`# Paste your verified CLI commands or YAML snippet here\`,
  },
];`;

const updated = content.replace(/\];\s*$/, entry + '\n');
fs.writeFileSync(targetPath, updated, 'utf8');
console.log(`Added "${titleArg}" (${id}) to ${fileMap[trackArg]}`);
