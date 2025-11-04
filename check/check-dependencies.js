// check-dependencies.js
// Script to verify that all dependencies are installed correctly

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Checking Todo App Dependencies...\n');

// Get the root directory (two levels up from check directory)
const rootDir = path.join(__dirname, '..');
const backendDir = path.join(rootDir, 'backend');
const frontendDir = path.join(rootDir, 'frontend');

// Function to check if a command exists
function checkCommand(command, name) {
  return new Promise((resolve) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.log(`❌ ${name} is not installed or not in PATH`);
        resolve(false);
      } else {
        console.log(`✅ ${name} is installed`);
        resolve(true);
      }
    });
  });
}

// Function to check if a directory exists
function checkDirectory(dirPath, name) {
  const exists = fs.existsSync(dirPath) && fs.lstatSync(dirPath).isDirectory();
  if (exists) {
    console.log(`✅ ${name} directory exists`);
  } else {
    console.log(`❌ ${name} directory does not exist`);
  }
  return exists;
}

// Function to check if node_modules exists in a directory
function checkNodeModules(dirPath, name) {
  const nodeModulesPath = path.join(dirPath, 'node_modules');
  const exists = fs.existsSync(nodeModulesPath) && fs.lstatSync(nodeModulesPath).isDirectory();
  if (exists) {
    console.log(`✅ ${name} node_modules installed`);
  } else {
    console.log(`❌ ${name} node_modules not found. Run 'npm install' in the ${name} directory`);
  }
  return exists;
}

async function checkDependencies() {
  // Check system dependencies
  console.log('--- System Dependencies ---');
  await checkCommand('node --version', 'Node.js');
  await checkCommand('npm --version', 'npm');
  await checkCommand('mongod --version', 'MongoDB');
  
  // Check project structure
  console.log('\n--- Project Structure ---');
  checkDirectory(backendDir, 'Backend');
  checkDirectory(frontendDir, 'Frontend');
  
  // Check if directories exist before checking node_modules
  const backendExists = fs.existsSync(backendDir) && fs.lstatSync(backendDir).isDirectory();
  const frontendExists = fs.existsSync(frontendDir) && fs.lstatSync(frontendDir).isDirectory();
  
  // Check node_modules installation
  console.log('\n--- Node Modules ---');
  let backendModules = false;
  let frontendModules = false;
  
  if (backendExists) {
    backendModules = checkNodeModules(backendDir, 'Backend');
  } else {
    console.log('❌ Backend node_modules not found. Backend directory does not exist');
  }
  
  if (frontendExists) {
    frontendModules = checkNodeModules(frontendDir, 'Frontend');
  } else {
    console.log('❌ Frontend node_modules not found. Frontend directory does not exist');
  }
  
  // Summary
  console.log('\n--- Summary ---');
  if (backendModules && frontendModules) {
    console.log('✅ All dependencies are installed. You can now run the application!');
    console.log('\nTo start the application:');
    console.log('1. Make sure MongoDB is running');
    console.log('2. Run: npm run dev');
  } else {
    console.log('❌ Some dependencies are missing. Please install them before running the application.');
    console.log('\nTo install dependencies:');
    console.log('1. Run: npm run install-all');
  }
}

// Run the check
checkDependencies();