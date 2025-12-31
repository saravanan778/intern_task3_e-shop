const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Update package.json with new dependencies
const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = require(packageJsonPath);

// Add new dependencies
packageJson.dependencies = {
  ...packageJson.dependencies,
  '@emotion/react': '^11.11.0',
  '@emotion/styled': '^11.11.0',
  '@mui/icons-material': '^5.11.16',
  '@mui/material': '^5.13.0',
  '@stripe/stripe-js': '^2.1.7',
  '@tanstack/react-query': '^4.29.5',
  'axios': '^1.4.0',
  'formik': '^2.2.9',
  'framer-motion': '^10.12.4',
  'react-helmet-async': '^2.0.0',
  'react-hook-form': '^7.43.9',
  'react-icons': '^4.8.0',
  'react-router-dom': '^6.11.1',
  'yup': '^1.1.1',
  'react-toastify': '^9.1.3',
  'react-query': '^3.39.3',
  'react-slick': '^0.29.0',
  'slick-carousel': '^1.8.1',
  'stripe': '^12.9.0'
};

// Add new dev dependencies
packageJson.devDependencies = {
  ...packageJson.devDependencies,
  'autoprefixer': '^10.4.14',
  'postcss': '^8.4.23',
  'tailwindcss': '^3.3.2',
  '@tailwindcss/forms': '^0.5.3',
  '@tailwindcss/typography': '^0.5.9'
};

// Save updated package.json
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

console.log('Updated package.json with new dependencies');

// Create directories if they don't exist
const dirs = [
  'src/assets',
  'src/components',
  'src/context',
  'src/hooks',
  'src/layouts',
  'src/pages',
  'src/routes',
  'src/services',
  'src/styles',
  'src/utils',
  'public/images'
];

dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

console.log('\nRun these commands to complete setup:');
console.log('1. cd frontend');
console.log('2. npm install');
console.log('3. npx tailwindcss init -p');
console.log('4. npm run dev');
